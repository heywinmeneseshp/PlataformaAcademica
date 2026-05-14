import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { api } from './api';

const SYNC_QUEUE_KEY = '@sync_queue';
const LAST_SYNC_KEY = '@last_sync';
const OFFLINE_DATA_KEY = '@offline_data';

class OfflineService {
  constructor() {
    this.isOnline = true;
    this.syncInProgress = false;
    this.unsubscribeNetInfo = null;
  }

  // Initialize network listener
  init() {
    this.unsubscribeNetInfo = NetInfo.addEventListener(state => {
      const wasOffline = !this.isOnline;
      this.isOnline = state.isConnected && state.isInternetReachable !== false;
      
      if (wasOffline && this.isOnline) {
        console.log('Back online - starting sync');
        this.syncAll();
      }
    });
  }

  // Cleanup
  destroy() {
    if (this.unsubscribeNetInfo) {
      this.unsubscribeNetInfo();
    }
  }

  // Save data locally
  async saveLocal(key, data) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Error saving local data:', error);
      return false;
    }
  }

  // Get local data
  async getLocal(key) {
    try {
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting local data:', error);
      return null;
    }
  }

  // Add operation to sync queue
  async addToSyncQueue(operation) {
    try {
      const queue = await this.getSyncQueue();
      queue.push({
        ...operation,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        retries: 0,
      });
      await AsyncStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(queue));
      return true;
    } catch (error) {
      console.error('Error adding to sync queue:', error);
      return false;
    }
  }

  // Get sync queue
  async getSyncQueue() {
    try {
      const queue = await AsyncStorage.getItem(SYNC_QUEUE_KEY);
      return queue ? JSON.parse(queue) : [];
    } catch (error) {
      console.error('Error getting sync queue:', error);
      return [];
    }
  }

  // Clear sync queue
  async clearSyncQueue() {
    await AsyncStorage.removeItem(SYNC_QUEUE_KEY);
  }

  // Generic offline-first fetch
  async fetchWithCache(key, fetchFunction, options = {}) {
    const { forceRefresh = false } = options;

    // Try local first (unless force refresh)
    if (!forceRefresh) {
      const localData = await this.getLocal(key);
      if (localData) {
        // Return local data and sync in background if online
        if (this.isOnline) {
          this.backgroundSync(key, fetchFunction);
        }
        return { success: true, data: localData, source: 'cache' };
      }
    }

    // If online, fetch from API
    if (this.isOnline) {
      try {
        const response = await fetchFunction();
        if (response.success) {
          await this.saveLocal(key, response.data);
          await this.updateLastSync();
        }
        return { ...response, source: 'api' };
      } catch (error) {
        // If API fails, try local
        const localData = await this.getLocal(key);
        if (localData) {
          return { success: true, data: localData, source: 'cache' };
        }
        throw error;
      }
    }

    // Offline and no cache
    throw new Error('No internet connection and no cached data');
  }

  // Background sync without blocking
  async backgroundSync(key, fetchFunction) {
    try {
      const response = await fetchFunction();
      if (response.success) {
        await this.saveLocal(key, response.data);
        await this.updateLastSync();
      }
    } catch (error) {
      console.log('Background sync failed:', error);
    }
  }

  // Create with offline support
  async createWithSync(endpoint, data, localKey, transformFunction) {
    if (this.isOnline) {
      try {
        const response = await api[endpoint](data);
        if (response.success) {
          // Update local cache
          const localData = await this.getLocal(localKey) || [];
          localData.push(response.data);
          await this.saveLocal(localKey, localData);
          return { success: true, data: response.data, synced: true };
        }
      } catch (error) {
        console.log('API create failed, saving offline');
      }
    }

    // Save offline with sync queue
    const tempId = `temp_${Date.now()}`;
    const offlineData = transformFunction ? transformFunction(data, tempId) : { ...data, id: tempId };
    
    await this.addToSyncQueue({
      type: 'CREATE',
      endpoint,
      data,
      localKey,
      tempId,
    });

    // Save to local storage
    const localData = await this.getLocal(localKey) || [];
    localData.push(offlineData);
    await this.saveLocal(localKey, localData);

    return { success: true, data: offlineData, synced: false };
  }

  // Update with offline support
  async updateWithSync(endpoint, id, data, localKey, identifier = 'id') {
    if (this.isOnline) {
      try {
        const response = await api[endpoint](id, data);
        if (response.success) {
          // Update local cache
          const localData = await this.getLocal(localKey) || [];
          const index = localData.findIndex(item => item[identifier] === id);
          if (index !== -1) {
            localData[index] = { ...localData[index], ...data };
            await this.saveLocal(localKey, localData);
          }
          return { success: true, data: response.data, synced: true };
        }
      } catch (error) {
        console.log('API update failed, saving offline');
      }
    }

    // Save offline with sync queue
    await this.addToSyncQueue({
      type: 'UPDATE',
      endpoint,
      id,
      data,
      localKey,
      identifier,
    });

    // Update local storage
    const localData = await this.getLocal(localKey) || [];
    const index = localData.findIndex(item => item[identifier] === id);
    if (index !== -1) {
      localData[index] = { ...localData[index], ...data, _offline: true };
      await this.saveLocal(localKey, localData);
    }

    return { success: true, data: localData[index], synced: false };
  }

  // Delete with offline support
  async deleteWithSync(endpoint, id, localKey, identifier = 'id') {
    if (this.isOnline) {
      try {
        const response = await api[`${endpoint}Delete`](id);
        if (response.success) {
          // Remove from local cache
          const localData = await this.getLocal(localKey) || [];
          const filtered = localData.filter(item => item[identifier] !== id);
          await this.saveLocal(localKey, filtered);
          return { success: true, synced: true };
        }
      } catch (error) {
        console.log('API delete failed, saving offline');
      }
    }

    // Save offline with sync queue
    await this.addToSyncQueue({
      type: 'DELETE',
      endpoint,
      id,
      localKey,
      identifier,
    });

    // Remove from local storage
    const localData = await this.getLocal(localKey) || [];
    const filtered = localData.filter(item => item[identifier] !== id);
    await this.saveLocal(localKey, filtered);

    return { success: true, synced: false };
  }

  // Sync all pending operations
  async syncAll() {
    if (this.syncInProgress || !this.isOnline) return;

    this.syncInProgress = true;
    console.log('Starting sync...');

    try {
      const queue = await this.getSyncQueue();
      if (queue.length === 0) {
        this.syncInProgress = false;
        return;
      }

      const failedOps = [];

      for (const operation of queue) {
        try {
          await this.processOperation(operation);
        } catch (error) {
          console.log('Sync operation failed:', error);
          operation.retries = (operation.retries || 0) + 1;
          if (operation.retries < 3) {
            failedOps.push(operation);
          }
        }
      }

      // Save failed operations back to queue
      await AsyncStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(failedOps));
      
      console.log(`Sync completed. ${queue.length - failedOps.length} succeeded, ${failedOps.length} failed`);
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      this.syncInProgress = false;
    }
  }

  // Process a single sync operation
  async processOperation(operation) {
    const { type, endpoint, data, id, localKey, tempId, identifier = 'id' } = operation;

    switch (type) {
      case 'CREATE': {
        const response = await api[endpoint](data);
        if (response.success) {
          // Replace temp item in local storage
          const localData = await this.getLocal(localKey) || [];
          const index = localData.findIndex(item => item.id === tempId);
          if (index !== -1) {
            localData[index] = response.data;
            await this.saveLocal(localKey, localData);
          }
        }
        break;
      }
      case 'UPDATE': {
        const response = await api[endpoint](id, data);
        if (response.success) {
          const localData = await this.getLocal(localKey) || [];
          const index = localData.findIndex(item => item[identifier] === id);
          if (index !== -1) {
            localData[index] = { ...localData[index], ...data, _offline: false };
            await this.saveLocal(localKey, localData);
          }
        }
        break;
      }
      case 'DELETE': {
        // Already removed locally, just confirm with API
        await api[`${endpoint}Delete`](id);
        break;
      }
    }
  }

  // Update last sync timestamp
  async updateLastSync() {
    await AsyncStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
  }

  // Get last sync timestamp
  async getLastSync() {
    return await AsyncStorage.getItem(LAST_SYNC_KEY);
  }

  // Clear all local data
  async clearAll() {
    const keys = await AsyncStorage.getAllKeys();
    const appKeys = keys.filter(k => k.startsWith('@'));
    await AsyncStorage.multiRemove(appKeys);
  }
}

export default new OfflineService();
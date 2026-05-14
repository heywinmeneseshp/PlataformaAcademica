import { useState, useEffect, useCallback } from 'react';
import offlineService from '../src/services/offlineService';
import NetInfo from '@react-native-community/netinfo';

export const useOffline = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);
  const [lastSync, setLastSync] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);

  // Initialize
  useEffect(() => {
    offlineService.init();

    const loadStatus = async () => {
      const queue = await offlineService.getSyncQueue();
      setPendingCount(queue.length);
      const lastSyncTime = await offlineService.getLastSync();
      setLastSync(lastSyncTime);
    };

    loadStatus();

    // Listen for network changes
    const unsubscribe = NetInfo.addEventListener(state => {
      const online = state.isConnected && state.isInternetReachable !== false;
      setIsOnline(online);
      
      if (online) {
        loadStatus();
      }
    });

    return () => {
      offlineService.destroy();
      unsubscribe();
    };
  }, []);

  // Create with offline support
  const createOffline = useCallback(async (endpoint, data, localKey, transformFunction) => {
    const result = await offlineService.createWithSync(endpoint, data, localKey, transformFunction);
    
    // Update pending count
    const queue = await offlineService.getSyncQueue();
    setPendingCount(queue.length);
    
    return result;
  }, []);

  // Update with offline support
  const updateOffline = useCallback(async (endpoint, id, data, localKey, identifier) => {
    const result = await offlineService.updateWithSync(endpoint, id, data, localKey, identifier);
    
    const queue = await offlineService.getSyncQueue();
    setPendingCount(queue.length);
    
    return result;
  }, []);

  // Delete with offline support
  const deleteOffline = useCallback(async (endpoint, id, localKey, identifier) => {
    const result = await offlineService.deleteWithSync(endpoint, id, localKey, identifier);
    
    const queue = await offlineService.getSyncQueue();
    setPendingCount(queue.length);
    
    return result;
  }, []);

  // Fetch with cache
  const fetchOffline = useCallback(async (key, fetchFunction, options) => {
    return await offlineService.fetchWithCache(key, fetchFunction, options);
  }, []);

  // Manual sync
  const syncNow = useCallback(async () => {
    setIsSyncing(true);
    try {
      await offlineService.syncAll();
      const queue = await offlineService.getSyncQueue();
      setPendingCount(queue.length);
      const lastSyncTime = await offlineService.getLastSync();
      setLastSync(lastSyncTime);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Clear all local data
  const clearLocalData = useCallback(async () => {
    await offlineService.clearAll();
    setPendingCount(0);
    setLastSync(null);
  }, []);

  return {
    isOnline,
    pendingCount,
    lastSync,
    isSyncing,
    createOffline,
    updateOffline,
    deleteOffline,
    fetchOffline,
    syncNow,
    clearLocalData,
  };
};

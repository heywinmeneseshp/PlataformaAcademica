import AsyncStorage from '@react-native-async-storage/async-storage';

const DEFAULT_API_URL = 'http://api-plataforma-academica:8000/api';
const AUTH_TOKEN_KEY = '@auth_token';

const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_URL ||
  DEFAULT_API_URL
).replace(/\/$/, '');

const endpoints = {
  login: '/auth/login',
  courses: '/courses',
  courseById: (id) => `/courses/${id}`,
  tasks: '/tasks',
  grades: '/grades',
  users: '/users',
  enrollments: '/enrollments',
  payments: '/payments',
  processPayment: '/payments/process',
  notifications: '/notifications',
  markNotificationRead: (id) => `/notifications/${id}/read`,
};

const buildQueryString = (params = {}) => {
  const query = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');

  return query ? `?${query}` : '';
};

const getStoredToken = async () => AsyncStorage.getItem(AUTH_TOKEN_KEY);

const saveAuthToken = async (payload) => {
  const token =
    payload?.token ||
    payload?.accessToken ||
    payload?.access_token ||
    payload?.data?.token ||
    payload?.data?.accessToken ||
    payload?.data?.access_token;

  if (token) {
    await AsyncStorage.setItem(AUTH_TOKEN_KEY, token);
  }

  return token;
};

const normalizeSuccess = (payload) => {
  if (payload && typeof payload === 'object' && typeof payload.success === 'boolean') {
    return payload;
  }

  if (payload && typeof payload === 'object' && Object.prototype.hasOwnProperty.call(payload, 'data')) {
    return { success: true, ...payload };
  }

  return { success: true, data: payload };
};

const normalizeError = (payload, status) => ({
  success: false,
  status,
  message:
    payload?.message ||
    payload?.error ||
    payload?.detail ||
    'No fue posible completar la solicitud.',
  data: payload,
});

const request = async (path, options = {}) => {
  const token = await getStoredToken();
  const headers = {
    Accept: 'application/json',
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    body: options.body && typeof options.body !== 'string'
      ? JSON.stringify(options.body)
      : options.body,
  });

  if (response.status === 204) {
    return { success: true, data: null };
  }

  const text = await response.text();
  let payload = null;

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { message: text };
    }
  }

  if (!response.ok) {
    return normalizeError(payload, response.status);
  }

  return normalizeSuccess(payload);
};

export const apiConfig = {
  baseUrl: API_BASE_URL,
  endpoints,
};

export const api = {
  login: async (email, password, role) => {
    const response = await request(endpoints.login, {
      method: 'POST',
      body: { email, password, role },
    });

    if (response.success) {
      await saveAuthToken(response);
    }

    return response;
  },

  logout: async () => {
    await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
    return { success: true };
  },

  getCourses: async (filters = {}) => (
    request(`${endpoints.courses}${buildQueryString(filters)}`)
  ),

  getCourseById: async (id) => request(endpoints.courseById(id)),

  getTasks: async (userId) => (
    request(`${endpoints.tasks}${buildQueryString({ userId })}`)
  ),

  createTask: async (taskData) => (
    request(endpoints.tasks, {
      method: 'POST',
      body: taskData,
    })
  ),

  getGrades: async (userId) => (
    request(`${endpoints.grades}${buildQueryString({ userId })}`)
  ),

  getUsers: async (filters = {}) => (
    request(`${endpoints.users}${buildQueryString(filters)}`)
  ),

  createUser: async (userData) => (
    request(endpoints.users, {
      method: 'POST',
      body: userData,
    })
  ),

  getEnrollments: async (filters = {}) => (
    request(`${endpoints.enrollments}${buildQueryString(filters)}`)
  ),

  getPayments: async (userId) => (
    request(`${endpoints.payments}${buildQueryString({ userId })}`)
  ),

  processPayment: async (paymentData) => (
    request(endpoints.processPayment, {
      method: 'POST',
      body: paymentData,
    })
  ),

  getNotifications: async (userId) => (
    request(`${endpoints.notifications}${buildQueryString({ userId })}`)
  ),

  markNotificationRead: async (id) => (
    request(endpoints.markNotificationRead(id), {
      method: 'PATCH',
    })
  ),
};

export default api;

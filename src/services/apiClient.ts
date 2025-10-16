// src/services/apiClient.ts
import * as authService from './authService';

const BASE_URL = import.meta.env.VITE_API_URL;

let isRefreshing = false;
let failedQueue: Array<{ resolve: (value?: unknown) => void, reject: (reason?: any) => void }> = [];

const processQueue = (error: any) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve();
    }
  });
  failedQueue = [];
};

async function baseRequest<T>(endpoint: string, method: string, body?: object): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;
  const options: RequestInit = {
    method,
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
  };
  if (body) {
    options.body = JSON.stringify(body);
  }
  return fetch(url, options).then(async (response) => {
    let data: any;
    try { data = await response.json(); } 
    catch (error) { data = null; }
    if (!response.ok) {
      const error: any = new Error(data?.message || 'API Error');
      error.status = response.status;
      throw error;
    }
    return data as T;
  });
}

async function request<T>(endpoint: string, method: string, body?: object): Promise<T> {
  try {
    return await baseRequest(endpoint, method, body);
  } catch (error: any) {
    if (error.status === 401) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve: () => resolve(baseRequest(endpoint, method, body)), reject });
        });
      }

      isRefreshing = true;

      try {
        await authService.refreshToken();
        processQueue(null);
        return await baseRequest(endpoint, method, body);
      } catch (refreshError) {
        processQueue(refreshError);
        window.dispatchEvent(new Event('auth-expired'));
        throw refreshError;
      } finally {
        isRefreshing = false;
      }
    }
    throw error;
  }
}

export default request;
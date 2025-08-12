import axios, { type AxiosError, type AxiosInstance } from 'axios';

const USE_MSW = import.meta.env.VITE_USE_MSW === 'true';
const API_BASE_URL = USE_MSW ? '/' : (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api');

function tokenExpirado(ts: string) {
  const exp = parseInt(ts, 10) + 30 * 60 * 1000;
  return Number.isFinite(exp) && Date.now() > exp;
}

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  const ts = localStorage.getItem('tokenTimestamp');
  if (token && ts) {
    if (tokenExpirado(ts)) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('tokenTimestamp');
      if (!location.pathname.startsWith('/login')) location.replace('/login');
      return config;
    }
    config.headers = config.headers ?? {};
    (config.headers as Record<string, string>).Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (error: AxiosError<any>) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('tokenTimestamp');
      if (!location.pathname.startsWith('/login')) location.replace('/login');
      return Promise.reject(new Error('Sessão expirada. Faça login novamente.'));
    }
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error('Tempo de requisição esgotado.'));
    }
    if (!error.response) {
      return Promise.reject(new Error('Falha de rede. Verifique sua conexão.'));
    }
    const data = error.response.data as Record<string, unknown> | undefined;
    const mensagem =
      (data?.erro as string) ||
      (data?.mensagem as string) ||
      (data?.message as string) ||
      (data?.error as string) ||
      'Não foi possível completar a solicitação. Tente novamente.';
    return Promise.reject(new Error(mensagem));
  }
);

export { api };
export default api;

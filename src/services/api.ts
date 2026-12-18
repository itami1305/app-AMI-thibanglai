import { API_URL } from '@/config/env';
import { AppError } from './errors';

export interface ApiResult<T, M = Record<string, unknown>> {
  data: T;
  message: string | null;
  meta: M;
}

interface ErrorBody {
  error?: { code?: string; message?: string; details?: Record<string, string[]>; request_id?: string };
}

const TIMEOUT = 20_000;
let token: string | null = null;

export const setApiToken = (value: string | null) => {
  token = value;
};
export const getApiToken = () => token;

/** Gọi API /v1/app. Luôn trả ApiResult hoặc ném AppError có thông báo tiếng Việt. */
async function request<T>(method: string, path: string, body?: unknown): Promise<ApiResult<T>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), body instanceof FormData ? TIMEOUT * 3 : TIMEOUT);
  let response: Response;

  try {
    response = await fetch(`${API_URL}/v1/app${path}`, {
      method,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined && !(body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body),
    });
  } catch (error) {
    throw controller.signal.aborted
      ? new AppError('timeout', 'Máy chủ phản hồi quá lâu. Vui lòng thử lại.', 0, {}, null, error)
      : new AppError('network_error', 'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.', 0, {}, null, error);
  } finally {
    clearTimeout(timer);
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch (error) {
    throw new AppError('invalid_response', `Máy chủ trả về dữ liệu không đọc được (mã ${response.status}).`, response.status >= 500 ? response.status : 0, {}, null, error);
  }

  if (!response.ok) {
    const detail = (json as ErrorBody).error;
    throw new AppError(detail?.code ?? 'http_error', detail?.message ?? `Máy chủ báo lỗi (mã ${response.status}).`, response.status, detail?.details ?? {}, detail?.request_id ?? null);
  }

  return json as ApiResult<T>;
}

export const api = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
  put: <T>(path: string, body?: unknown) => request<T>('PUT', path, body),
  delete: <T>(path: string, body?: unknown) => request<T>('DELETE', path, body),
};

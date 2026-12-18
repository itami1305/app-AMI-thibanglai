import { APP_VERSION, API_URL, PLATFORM } from '@/config/env';
import { storage } from './storage';
import { showToast } from './toast';

/**
 * Dịch vụ lỗi duy nhất của app: đổi mọi lỗi về AppError, hiện cho người dùng và ghi log về máy chủ.
 * Màn hình chỉ cần gọi handleError(); không tự dùng Alert hay console.
 */
export class AppError extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly status = 0,
    readonly details: Record<string, string[]> = {},
    readonly requestId: string | null = null,
    readonly original?: unknown,
  ) {
    super(message);
    this.name = 'AppError';
  }

  /** Lỗi do người dùng (sai dữ liệu, hết chỗ...) chỉ hiện, không ghi log. */
  get expected() {
    return this.status >= 400 && this.status < 500;
  }
}

interface LogEntry {
  client_id: string;
  level: 'error' | 'warning';
  code: string;
  message: string;
  screen: string | null;
  action: string | null;
  request_id: string | null;
  platform: string;
  app_version: string;
  stack: string | null;
  occurred_at: string;
}

interface ErrorContext {
  /** Việc đang làm, ví dụ "đặt lịch". */
  action: string;
  /** Không hiện toast khi màn hình đã tự hiển thị lỗi. */
  silent?: boolean;
}

const QUEUE_KEY = 'client_logs';
const QUEUE_LIMIT = 50;
const BATCH = 20;

let currentScreen: string | null = null;
let getToken: () => string | null = () => null;
let onUnauthenticated: () => void = () => undefined;
let queue: Promise<void> = Promise.resolve();

export const setCurrentScreen = (screen: string) => {
  currentScreen = screen;
};

/** Nối với phiên đăng nhập mà không tạo phụ thuộc vòng. */
export function connectErrors(options: { getToken: () => string | null; onUnauthenticated: () => void }) {
  getToken = options.getToken;
  onUnauthenticated = options.onUnauthenticated;
}

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  const message = error instanceof Error ? error.message : String(error);
  return new AppError('app_error', 'Ứng dụng gặp lỗi. Vui lòng thử lại.', 0, {}, null, error instanceof Error ? error : new Error(message));
}

export function handleError(error: unknown, { action, silent = false }: ErrorContext): AppError {
  const appError = toAppError(error);
  if (!appError.expected) void logError(appError, action);
  const signedOut = appError.code === 'unauthenticated';
  // Hết phiên thì luôn báo, vì app sắp tự về màn đăng nhập.
  if (!silent || signedOut) showToast(appError.message, 'error');
  if (signedOut) onUnauthenticated();
  return appError;
}

/** Che số điện thoại, CCCD và token lỡ nằm trong nội dung lỗi. */
export const maskSensitive = (text: string) =>
  text.replace(/Bearer\s+\S+/gi, 'Bearer [ẩn]').replace(/(?<!\d)(?:\+?84|0)\d{8,11}(?!\d)/g, '[số đã ẩn]');

const uuid = () =>
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const random = Math.floor(Math.random() * 16);
    return (char === 'x' ? random : (random & 0x3) | 0x8).toString(16);
  });

/** Các thao tác trên hàng đợi chạy lần lượt để không ghi đè nhau. */
function enqueue(task: () => Promise<void>): Promise<void> {
  // Ghi log hỏng thì bỏ qua có chủ đích: không được làm hỏng thao tác chính hay tự sinh thêm lỗi.
  queue = queue.then(task).catch(() => undefined);
  return queue;
}

export function logError(error: AppError, action: string | null): Promise<void> {
  const source = error.original instanceof Error ? error.original : error;
  const entry: LogEntry = {
    client_id: uuid(),
    level: error.code === 'network_error' || error.code === 'timeout' ? 'warning' : 'error',
    code: error.code,
    message: maskSensitive(source === error ? error.message : `${error.message} ${source.message}`).slice(0, 900),
    screen: currentScreen,
    action,
    request_id: error.requestId,
    platform: PLATFORM,
    app_version: APP_VERSION,
    stack: source.stack ? maskSensitive(source.stack).slice(0, 4000) : null,
    occurred_at: new Date().toISOString(),
  };

  return enqueue(async () => {
    const entries = (await storage.get<LogEntry[]>(QUEUE_KEY)) ?? [];
    await storage.set(QUEUE_KEY, [...entries, entry].slice(-QUEUE_LIMIT));
    await send();
  });
}

/** Gửi lại log còn tồn, gọi khi mở app. */
export const flushLogs = () => enqueue(send);

async function send(): Promise<void> {
  const entries = (await storage.get<LogEntry[]>(QUEUE_KEY)) ?? [];
  if (entries.length === 0) return;
  const batch = entries.slice(0, BATCH);
  const token = getToken();
  const response = await fetch(`${API_URL}/v1/app/client-logs`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ logs: batch }),
  });
  // 422: dữ liệu hỏng, giữ lại cũng không bao giờ gửi được.
  if (response.ok || response.status === 422) await storage.set(QUEUE_KEY, entries.slice(BATCH));
}

/** Bắt lỗi JS không nằm trong try/catch nào. */
export function installGlobalHandlers() {
  const utils = (globalThis as { ErrorUtils?: { getGlobalHandler(): (e: Error, fatal?: boolean) => void; setGlobalHandler(h: (e: Error, fatal?: boolean) => void): void } }).ErrorUtils;
  if (utils) {
    const previous = utils.getGlobalHandler();
    utils.setGlobalHandler((error, fatal) => {
      void logError(new AppError(fatal ? 'fatal_error' : 'uncaught_error', 'Lỗi không được xử lý.', 0, {}, null, error), null);
      previous(error, fatal);
    });
  }
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('unhandledrejection', (event) => void handleError(event.reason, { action: 'chạy nền' }));
  }
}

import { createStore } from './store';

export interface Toast {
  id: number;
  message: string;
  tone: 'info' | 'error';
}

export const toastStore = createStore<Toast | null>(null);

let timer: ReturnType<typeof setTimeout> | undefined;

/** Thông báo nhanh ở cuối màn. Lỗi hiện lâu hơn để kịp đọc. */
export function showToast(message: string, tone: Toast['tone'] = 'info') {
  clearTimeout(timer);
  toastStore.set({ id: Date.now(), message, tone });
  timer = setTimeout(() => toastStore.set(null), tone === 'error' ? 5000 : 2600);
}

export const hideToast = () => toastStore.set(null);

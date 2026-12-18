import { useCallback, useRef, useState } from 'react';

import { AppError, handleError } from '@/services/errors';
import { hideToast, showToast } from '@/services/toast';

/**
 * Gửi dữ liệu: chặn bấm hai lần, hiện thông báo của máy chủ, gom lỗi theo từng trường.
 * Mã lỗi ở shownCode do màn hình tự hiện (ví dụ bảng hỏi lại) nên không hiện thêm thông báo nổi.
 * run() trả kết quả khi thành công, undefined khi lỗi (lỗi đã được hiển thị).
 */
export function useAction<A extends unknown[], R>(action: string, callback: (...args: A) => Promise<R>, shownCode?: string) {
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const running = useRef(false);

  const run = useCallback(
    async (...args: A): Promise<R | undefined> => {
      if (running.current) return undefined;
      running.current = true;
      setBusy(true);
      setErrors({});
      hideToast();
      try {
        const result = await callback(...args);
        const message = (result as { message?: string | null } | undefined)?.message;
        if (message) showToast(message);
        return result;
      } catch (caught) {
        const error = handleError(caught, { action, silent: shownCode !== undefined && caught instanceof AppError && caught.code === shownCode });
        setErrors(Object.fromEntries(Object.entries(error.details).map(([key, messages]) => [key, messages[0] ?? ''])));
        return undefined;
      } finally {
        running.current = false;
        setBusy(false);
      }
    },
    [action, callback, shownCode],
  );

  return { run, busy, errors, setErrors };
}

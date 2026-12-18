import { useCallback, useEffect, useRef, useState } from 'react';

import type { ExamPaper } from '@/api/student';
import type { ApiResult } from '@/services/api';
import { handleError } from '@/services/errors';
import { storage } from '@/services/storage';
import { useAction } from './use-action';

export type Answers = Record<number, number>;

export interface ExamSessionOptions {
  secondsLeft: number;
  /** Khóa lưu bài làm trên máy. */
  storageKey: string;
  submitAnswers: (answers: Answers) => Promise<ApiResult<ExamPaper>>;
  onSubmitted: (paper: ExamPaper) => Promise<void> | void;
}

/** Đồng hồ và bài làm của một lượt thi thử. Bài làm lưu trên máy để thoát app vẫn làm tiếp được; hết giờ tự nộp. */
export function useExamSession({ secondsLeft: initialSeconds, storageKey: key, submitAnswers, onSubmitted }: ExamSessionOptions) {
  const [answers, setAnswers] = useState<Answers>({});
  const [loaded, setLoaded] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const deadline = useRef<number | null>(null);
  const autoSubmitted = useRef(false);

  useEffect(() => {
    storage
      .get<Answers>(key)
      .then((saved) => saved && setAnswers(saved))
      .catch((error) => void handleError(error, { action: 'đọc bài thi đã lưu', silent: true }))
      .finally(() => setLoaded(true));
  }, [key]);

  const send = useCallback(async () => {
    const result = await submitAnswers(answers);
    await storage.remove(key);
    await onSubmitted(result.data);
    return result;
  }, [submitAnswers, answers, key, onSubmitted]);
  const { run: submit, busy } = useAction('nộp bài thi thử', send);

  useEffect(() => {
    deadline.current ??= Date.now() + initialSeconds * 1000;
    const timer = setInterval(() => setSecondsLeft(Math.max(0, Math.round(((deadline.current ?? 0) - Date.now()) / 1000))), 500);
    return () => clearInterval(timer);
  }, [initialSeconds]);

  useEffect(() => {
    if (secondsLeft > 0 || !loaded || autoSubmitted.current) return;
    autoSubmitted.current = true;
    void submit();
  }, [secondsLeft, loaded, submit]);

  const choose = (number: number, choice: number) => {
    const next = { ...answers, [number]: choice };
    setAnswers(next);
    storage.set(key, next).catch((error) => void handleError(error, { action: 'lưu bài thi', silent: true }));
  };

  return { answers, choose, secondsLeft, submit, busy };
}

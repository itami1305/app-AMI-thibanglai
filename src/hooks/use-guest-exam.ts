import { useCallback, useEffect, useRef, useState } from 'react';

import { guestApi, type GuestPaper } from '@/api/guest';
import type { ExamPaper } from '@/api/student';
import { handleError, type AppError } from '@/services/errors';
import { storage } from '@/services/storage';
import type { ApiState } from './use-api';
import type { Answers } from './use-exam-session';

interface SavedExam {
  licenseClass: string;
  paper: GuestPaper;
  /** Hạn nộp theo giờ của máy. */
  deadline: number;
}

const PAPER_KEY = 'guest_exam';
export const GUEST_ANSWERS_KEY = 'guest_exam_answers';

/**
 * Bài thi thử của khách. Máy chủ không lưu, nên đề đang làm được giữ trên máy:
 * thoát giữa chừng rồi vào lại cùng hạng thì làm tiếp.
 */
export function useGuestExam(licenseClass: string) {
  const [paper, setPaper] = useState<GuestPaper | null>(null);
  const [result, setResult] = useState<ExamPaper | null>(null);
  const [error, setError] = useState<AppError | null>(null);
  const turn = useRef(0);

  const load = useCallback(async () => {
    const mine = ++turn.current;
    setError(null);
    setPaper(null);
    setResult(null);
    try {
      const saved = await storage.get<SavedExam>(PAPER_KEY);
      const left = saved ? Math.round((saved.deadline - Date.now()) / 1000) : 0;
      if (saved && saved.licenseClass === licenseClass && left > 0) {
        if (mine === turn.current) setPaper({ ...saved.paper, exam: { ...saved.paper.exam, seconds_left: left } });
        return;
      }
      const { data } = await guestApi.startExam(licenseClass);
      if (mine !== turn.current) return;
      await storage.remove(GUEST_ANSWERS_KEY);
      await storage.set(PAPER_KEY, { licenseClass, paper: data, deadline: Date.now() + data.exam.seconds_left * 1000 } satisfies SavedExam);
      if (mine === turn.current) setPaper(data);
    } catch (caught) {
      const failure = handleError(caught, { action: 'tạo đề thi thử', silent: true });
      if (mine === turn.current) setError(failure);
    }
  }, [licenseClass]);

  useEffect(() => {
    // Mở màn là tải đề đang làm dở hoặc tạo đề mới.
    void load();
    const current = turn;
    return () => {
      current.current++;
    };
  }, [load]);

  const ticket = paper?.ticket ?? '';
  const submitAnswers = useCallback((answers: Answers) => guestApi.submitExam(ticket, answers), [ticket]);
  const onSubmitted = useCallback(async (graded: ExamPaper) => {
    await storage.remove(PAPER_KEY);
    setResult(graded);
  }, []);

  const state: ApiState<GuestPaper> = { data: paper ?? undefined, meta: {}, error, loading: !paper && !error, refreshing: false, reload: load, refresh: load };
  return { state, result, submitAnswers, onSubmitted, restart: load };
}

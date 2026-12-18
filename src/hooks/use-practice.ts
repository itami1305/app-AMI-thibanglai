import { useCallback, useEffect, useRef, useState } from 'react';

import { studentApi, type Question, type Solution } from '@/api/student';
import type { ApiResult } from '@/services/api';
import { handleError, type AppError } from '@/services/errors';
import type { ApiState } from './use-api';

type Answer = Solution & { is_correct: boolean };

/** Nơi lấy câu hỏi và chấm: của học viên hoặc của khách. Phải giữ nguyên giữa các lần vẽ. */
export interface PracticeSource {
  questions: (query: string) => Promise<ApiResult<Question[]>>;
  answer: (number: number, choice: number) => Promise<ApiResult<Answer>>;
}

/**
 * Một lượt ôn: tải từng lô 20 câu, chấm từng câu trên máy chủ.
 * Tổng số câu chốt lúc bắt đầu vì bộ lọc "chưa làm" và "câu sai" ngắn dần khi trả lời.
 */
export function usePractice(filter: string, chapter?: string, source: PracticeSource = studentApi) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [solution, setSolution] = useState<Answer | null>(null);
  const [error, setError] = useState<AppError | null>(null);
  const [busy, setBusy] = useState(false);
  const turn = useRef(0);

  const fetchBatch = useCallback(
    (after: number): Promise<ApiResult<Question[]>> => {
      const query = new URLSearchParams({ filter, after: String(after), ...(chapter ? { chapter } : {}) });
      return source.questions(query.toString());
    },
    [filter, chapter, source],
  );

  const restart = useCallback(async () => {
    const mine = ++turn.current;
    setTotal(null);
    setError(null);
    try {
      const { data, meta } = await fetchBatch(0);
      if (mine !== turn.current) return;
      setQuestions(data);
      setIndex(0);
      setCorrect(0);
      setChoice(null);
      setSolution(null);
      setTotal(Number(meta.total));
    } catch (caught) {
      const failure = handleError(caught, { action: 'tải câu hỏi', silent: true });
      if (mine === turn.current) setError(failure);
    }
  }, [fetchBatch]);

  useEffect(() => {
    // Lượt ôn bắt đầu bằng việc tải dữ liệu từ máy chủ.
    void restart();
  }, [restart]);

  const question = questions[index];

  const answer = async (selected: number) => {
    if (!question || solution || busy) return;
    setBusy(true);
    setChoice(selected);
    try {
      const { data } = await source.answer(question.number, selected);
      setSolution(data);
      if (data.is_correct) setCorrect((value) => value + 1);
    } catch (caught) {
      setChoice(null);
      handleError(caught, { action: 'chấm câu hỏi' });
    } finally {
      setBusy(false);
    }
  };

  const next = async () => {
    if (!question || busy) return;
    if (index + 1 >= questions.length && index + 1 < (total ?? 0)) {
      setBusy(true);
      try {
        const { data } = await fetchBatch(question.number);
        if (data.length === 0) setTotal(index + 1);
        setQuestions((list) => [...list, ...data]);
      } catch (caught) {
        handleError(caught, { action: 'tải câu tiếp theo' });
        return;
      } finally {
        setBusy(false);
      }
    }
    setChoice(null);
    setSolution(null);
    setIndex(index + 1);
  };

  const state: ApiState<true> = { data: total === null ? undefined : true, meta: {}, error, loading: total === null && !error, refreshing: false, reload: restart, refresh: restart };
  return { state, question, solution, choice, busy, correct, total: total ?? 0, position: index + 1, finished: total !== null && total > 0 && index >= total, answer, next, restart };
}

import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';

import { api, type ApiResult } from '@/services/api';
import { handleError, type AppError } from '@/services/errors';

interface State<T> {
  path: string | null;
  result: ApiResult<T> | null;
  error: AppError | null;
}

export interface ApiState<T> {
  data: T | undefined;
  meta: Record<string, unknown>;
  error: AppError | null;
  loading: boolean;
  refreshing: boolean;
  reload: () => Promise<void>;
  refresh: () => Promise<void>;
}

/** Tải dữ liệu GET mỗi khi màn hình được mở lại. Đổi path thì tải lại; path null thì chưa tải. */
export function useApi<T>(path: string | null, action: string): ApiState<T> {
  const [state, setState] = useState<State<T>>({ path: null, result: null, error: null });
  const [refreshing, setRefreshing] = useState(false);
  const turn = useRef(0);

  const reload = useCallback(async () => {
    if (path === null) return;
    const mine = ++turn.current;
    try {
      const result = await api.get<T>(path);
      if (mine === turn.current) setState({ path, result, error: null });
    } catch (caught) {
      const error = handleError(caught, { action, silent: true });
      if (mine === turn.current) setState((previous) => ({ path, result: previous.path === path ? previous.result : null, error }));
    }
  }, [path, action]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  }, [reload]);

  useFocusEffect(
    useCallback(() => {
      void reload();
      return () => {
        turn.current++;
      };
    }, [reload]),
  );

  const current = state.path === path;
  return {
    data: current ? state.result?.data : undefined,
    meta: (current && state.result?.meta) || {},
    error: current ? state.error : null,
    loading: path !== null && !current,
    refreshing,
    reload,
    refresh,
  };
}

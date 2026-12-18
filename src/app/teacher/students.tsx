import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import type { MyStudent } from '@/api/teacher';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { StudentRow } from '@/components/teacher/student-row';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { TextField } from '@/components/ui/text-field';
import { useApi } from '@/hooks/use-api';
import { colors } from '@/theme';

export default function StudentsScreen() {
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');
  const state = useApi<MyStudent[]>(`/teacher/students?q=${encodeURIComponent(query)}`, 'tải danh sách học viên');

  useEffect(() => {
    const timer = setTimeout(() => setQuery(text.trim()), 350);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <AppScreen title="HỌC VIÊN" refreshing={state.refreshing} onRefresh={state.refresh}>
      <TextField placeholder="Tìm tên học viên" value={text} onChangeText={setText} autoCorrect={false} left={<Icon name="tim" color={colors.muted} />} />
      <AsyncView state={state} empty={(items) => items.length === 0 && (query ? 'Không tìm thấy học viên.' : 'Học viên đặt ca của bạn sẽ hiện ở đây.')}>
        {(items) => items.map((student) => <StudentRow key={student.id} student={student} />)}
      </AsyncView>
      <Button title="Xếp lịch sát hạch" icon="lich" variant="outline" onPress={() => router.navigate('/teacher/exams')} />
    </AppScreen>
  );
}

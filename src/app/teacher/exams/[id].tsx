import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { teacherApi, type Candidate } from '@/api/teacher';
import { AppScreen } from '@/components/layout/app-screen';
import { AsyncView } from '@/components/layout/async-view';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { DetailRow, Rows } from '@/components/ui/rows';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { colors } from '@/theme';

export default function ExamCandidatesScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const state = useApi<Candidate[]>(`/teacher/exams/${id}/candidates`, 'tải học viên đủ điều kiện');
  const [current, setCurrent] = useState<number | null>(null);
  const add = useAction('xếp học viên đi thi', teacherApi.addCandidate);

  return (
    <AppScreen title="XẾP HỌC VIÊN ĐI THI" back={{ label: 'Lịch sát hạch', href: '/teacher/exams' }} refreshing={state.refreshing} onRefresh={state.refresh}>
      <AsyncView state={state} empty={(items) => items.length === 0 && 'Không còn học viên nào để xếp vào kỳ này.'}>
        {(items) => (
          <Section title="Học viên">
            <Rows>
              {items.map((student) => {
                const blocked = student.issues.length > 0;
                return (
                  <DetailRow
                    key={student.id}
                    title={`${student.name} (${student.percent}%)`}
                    detail={[...student.issues, ...student.warnings].join('\n') || student.course_code}
                    detailColor={blocked ? colors.red : student.warnings.length > 0 ? colors.amber : colors.muted}>
                    <Button
                      title="Xếp"
                      height={42}
                      size={14}
                      disabled={blocked || add.busy}
                      busy={add.busy && current === student.id}
                      onPress={async () => {
                        setCurrent(student.id);
                        if (await add.run(Number(id), student.id)) await state.reload();
                      }}
                    />
                  </DetailRow>
                );
              })}
            </Rows>
          </Section>
        )}
      </AsyncView>
    </AppScreen>
  );
}

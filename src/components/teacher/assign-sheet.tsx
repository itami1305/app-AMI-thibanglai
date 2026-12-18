import { useState } from 'react';

import { teacherApi, type SessionStudent, type TeacherSession } from '@/api/teacher';
import { AsyncView } from '@/components/layout/async-view';
import { Button } from '@/components/ui/button';
import { FieldError } from '@/components/ui/field-error';
import { FormFooter } from '@/components/ui/form-footer';
import { Sheet } from '@/components/ui/sheet';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { timeRange } from '@/utils/format';
import { activeBookings } from '@/utils/sessions';
import { StudentPicker } from './student-picker';

/** Bảng chọn học viên để xếp thêm vào một ca đã khai. */
export function AssignSheet({ session, visible, onClose, onSaved }: { session: TeacherSession; visible: boolean; onClose: () => void; onSaved: () => Promise<void> }) {
  const [selected, setSelected] = useState<number[]>([]);
  const state = useApi<SessionStudent[]>(visible ? '/teacher/session-students' : null, 'tải học viên để xếp lịch');
  const assign = useAction('xếp học viên vào ca', teacherApi.assign);
  const inside = new Set(activeBookings(session).map(({ student }) => student.id));

  const submit = async () => {
    if (!(await assign.run(session.id, selected))) return;
    setSelected([]);
    onClose();
    await onSaved();
  };

  return (
    <Sheet visible={visible} title="Xếp học viên vào ca" subtitle={`${session.type_label}, ${timeRange(session.starts_at, session.ends_at)}. Học viên nhận thông báo ngay.`} onClose={onClose}>
      <AsyncView state={state}>{(students) => <StudentPicker students={students.filter(({ id }) => !inside.has(id))} selected={selected} onChange={setSelected} />}</AsyncView>
      <FieldError message={assign.errors.student_ids} />
      <FormFooter>
        <Button title={selected.length > 0 ? `XẾP ${selected.length} HỌC VIÊN` : 'CHỌN HỌC VIÊN'} disabled={selected.length === 0} busy={assign.busy} onPress={submit} />
      </FormFooter>
    </Sheet>
  );
}

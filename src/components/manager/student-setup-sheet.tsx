import { router } from 'expo-router';
import { useState } from 'react';

import { managerApi, type SchoolStudent } from '@/api/manager';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Choice } from '@/components/ui/choice';
import { FieldError } from '@/components/ui/field-error';
import { FormFooter } from '@/components/ui/form-footer';
import { Hint } from '@/components/ui/hint';
import { Sheet } from '@/components/ui/sheet';
import { useAction } from '@/hooks/use-action';

/** Bổ sung khóa và chương trình đào tạo còn thiếu của một học viên. */
export function StudentSetupSheet({ student, visible, onClose, onSaved }: { student: SchoolStudent; visible: boolean; onClose: () => void; onSaved: () => Promise<void> }) {
  const [courseId, setCourseId] = useState(student.course_id);
  const [program, setProgram] = useState(student.program);
  const save = useAction('bổ sung ghi danh', managerApi.setupStudent);
  const needsCourse = student.course_id === null;
  const course = student.courses.find(({ id }) => id === courseId);
  // Khóa đã có hạng đào tạo thì học viên theo khóa, không phải chọn.
  const fixed = course?.program ?? null;
  const settled = fixed ?? program;

  const submit = async () => {
    if (!(await save.run(student.id, { training_course_id: courseId, program: settled }))) return;
    onClose();
    await onSaved();
  };

  return (
    <Sheet visible={visible} title={student.name} subtitle={`Hạng ${student.license_class}. Chọn xong, học viên thấy ngay số giờ phải học.`} onClose={onClose}>
      {needsCourse ? (
        <>
          <AppText weight={600}>Khóa</AppText>
          {student.courses.length > 0 ? (
            <Choice columns={1} options={student.courses.map(({ id, code, name }) => ({ value: String(id), label: name ? `${code} - ${name}` : code }))} selected={courseId === null ? [] : [String(courseId)]} onToggle={(value) => setCourseId(Number(value))} />
          ) : (
            <>
              <Hint>{`Trường chưa có khóa hạng ${student.license_class} đang nhận học viên. Tạo khóa rồi quay lại, hoặc chọn chương trình trước.`}</Hint>
              <Button
                title="Tạo khóa"
                variant="outline"
                onPress={() => {
                  onClose();
                  router.push('/teacher/school/courses/new');
                }}
              />
            </>
          )}
          <FieldError message={save.errors.training_course_id} />
        </>
      ) : null}
      <AppText weight={600}>Chương trình đào tạo</AppText>
      {fixed ? <Hint>{`Theo khóa ${course?.code}: ${student.programs.find(({ value }) => value === fixed)?.label ?? fixed}.`}</Hint> : <Choice options={student.programs} selected={program ? [program] : []} onToggle={setProgram} />}
      <FieldError message={save.errors.program} />
      <FormFooter errors={save.errors}>
        <Button title="LƯU" disabled={!settled && courseId === student.course_id} busy={save.busy} onPress={submit} />
      </FormFooter>
    </Sheet>
  );
}

import { useState } from 'react';

import { managerApi, type Course, type School } from '@/api/manager';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/card';
import { Choice } from '@/components/ui/choice';
import { FormFooter } from '@/components/ui/form-footer';
import { FormStack } from '@/components/ui/form-stack';
import { Hint } from '@/components/ui/hint';
import { TextField } from '@/components/ui/text-field';
import { useAction } from '@/hooks/use-action';
import { acceptsStudents, codeYear, courseForm, nextCode, validateCourse, type CourseForm as Form } from '@/utils/course-form';
import { CourseInfoSection, CourseSchoolSection, CourseStudentsSection } from './course-info-sections';
import { CoursePlanSection, CourseReportSection, CourseScheduleSection } from './course-plan-sections';

const states = [
  { value: 'open', label: 'Đang nhận' },
  { value: 'closed', label: 'Đã đóng' },
] as const;

/** Khai khóa theo Mẫu số 01, Mẫu số 03 Thông tư 14/2025/TT-BXD và lịch hiện cho học viên. */
export function CourseForm({ course, courses, school, onSaved }: { course?: Course; courses: Course[]; school: School; onSaved: () => void }) {
  const [form, setForm] = useState<Form>(() => courseForm(school, courses, course));
  const save = useAction('lưu khóa', managerApi.saveCourse);
  const suggested = (starts: string) => nextCode(school.registry_code, courses, codeYear(starts));
  const patch = (next: Partial<Form>) =>
    setForm((current) => {
      const merged = { ...current, ...next };
      // Mã đang là mã gợi ý thì đổi theo năm khai giảng; mã tự gõ giữ nguyên.
      return !course && next.starts !== undefined && current.code === suggested(current.starts) ? { ...merged, code: suggested(merged.starts) } : merged;
    });
  const section = { form, patch, errors: save.errors, school, program: school.programs.find((item) => item.value === form.program) };
  const accepting = acceptsStudents(form.status);

  const submit = async () => {
    const { body, errors } = validateCourse(form, school.programs, course?.code);
    if (!body) return save.setErrors(errors);
    if (await save.run(course?.id ?? null, body)) onSaved();
  };

  return (
    <>
      <CourseSchoolSection school={school} />
      <CourseInfoSection {...section} />
      <CourseStudentsSection {...section} />
      <CourseReportSection {...section} />
      <CoursePlanSection {...section} />
      <CourseScheduleSection {...section} />
      <Section title="Nhận học viên và ghi chú">
        <FormStack>
          {accepting ? <Choice options={states} selected={[form.open ? 'open' : 'closed']} onToggle={(value) => patch({ open: value === 'open' })} /> : null}
          <Hint>{accepting ? 'AMI chỉ xếp được học viên mới vào khóa đang nhận.' : 'Khóa nháp, đã kết thúc hoặc đã hủy không nhận học viên mới.'}</Hint>
          <TextField label="Ghi chú" multiline maxLength={1000} value={form.note} onChangeText={(note) => patch({ note })} error={save.errors.note} />
        </FormStack>
      </Section>
      <FormFooter errors={save.errors}>
        <Button title="LƯU KHÓA" busy={save.busy} onPress={submit} />
      </FormFooter>
    </>
  );
}

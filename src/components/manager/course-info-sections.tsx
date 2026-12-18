import type { Program, School } from '@/api/manager';
import { AppText } from '@/components/ui/app-text';
import { Section } from '@/components/ui/card';
import { Choice } from '@/components/ui/choice';
import { DateField } from '@/components/ui/date-field';
import { FormCell, FormPair, FormStack } from '@/components/ui/form-stack';
import { Hint } from '@/components/ui/hint';
import { Row, Rows } from '@/components/ui/rows';
import { SelectField } from '@/components/ui/select-field';
import { TextField } from '@/components/ui/text-field';
import { changeDuration, COURSE_STATUSES, studentTotal, type CourseForm } from '@/utils/course-form';
import { fullDate } from '@/utils/format';

export interface CourseSectionProps {
  form: CourseForm;
  patch: (next: Partial<CourseForm>) => void;
  errors: Record<string, string | undefined>;
  school: School;
  program?: Program;
}

const kinds = [
  { value: 'new', label: 'Đào tạo mới' },
  { value: 'upgrade', label: 'Nâng hạng' },
] as const;

export function CourseSchoolSection({ school }: Pick<CourseSectionProps, 'school'>) {
  const licence = school.training_license_no;
  return (
    <Section title="Cơ sở đào tạo">
      <Rows>
        <Row label="Nơi cấp phép" value={school.training_license_issuer ?? 'Chưa có'} />
        <Row label="Tên" value={school.name} />
        <Row label="Giấy phép đào tạo" value={licence ? `${licence}${school.training_license_issued_at ? ` ngày ${fullDate(school.training_license_issued_at)}` : ''}` : 'Chưa có'} />
        <Row label="Mã cơ sở" value={school.registry_code ?? 'Chưa có'} />
      </Rows>
      {licence && school.registry_code && school.training_license_issuer ? null : <Hint>Phần còn thiếu do AMI bổ sung trong hồ sơ trường.</Hint>}
    </Section>
  );
}

/** Mã, tên, hạng, thời gian và trạng thái của khóa. */
export function CourseInfoSection({ form, patch, errors, school, program }: CourseSectionProps) {
  return (
    <Section title="Thông tin khóa">
      <FormStack>
        <TextField label="Mã khóa" placeholder="Ví dụ: 01003K260001" autoCapitalize="characters" autoCorrect={false} maxLength={30} value={form.code} onChangeText={(code) => patch({ code })} error={errors.code} />
        <Hint>Mã cơ sở (5 số) + K + 2 số cuối của năm + 4 số thứ tự.</Hint>
        <TextField label="Tên khóa" placeholder="Ví dụ: Khóa B 01/2026" maxLength={150} value={form.name} onChangeText={(name) => patch({ name })} error={errors.name} />
        <AppText weight={600}>Hệ đào tạo</AppText>
        <Choice options={kinds} selected={[form.upgrade ? 'upgrade' : 'new']} onToggle={(kind) => patch({ upgrade: kind === 'upgrade', program: null })} />
        <SelectField
          label="Hạng đào tạo"
          value={form.program}
          onChange={(value) => patch({ program: value })}
          options={school.programs.filter((item) => item.is_upgrade === form.upgrade).map((item) => ({ value: item.value, label: item.label, detail: `Không quá ${item.max_days} ngày` }))}
          error={errors.program}
        />
        <FormPair>
          <FormCell>
            <TextField label="Số QĐ khai giảng" placeholder="Có thể để trống" maxLength={50} value={form.decisionNo} onChangeText={(decisionNo) => patch({ decisionNo })} error={errors.decision_no} />
          </FormCell>
          <FormCell>
            <DateField label="Ngày quyết định" value={form.decided_on} onChange={(decided_on) => patch({ decided_on })} error={errors.decided_on} />
          </FormCell>
        </FormPair>
        <FormPair>
          <FormCell>
            <DateField label="Ngày khai giảng" value={form.starts} onChange={(starts) => patch(changeDuration(form, { starts }))} error={errors.starts_on} />
          </FormCell>
          <FormCell>
            <DateField label="Ngày bế giảng" value={form.ends} onChange={(ends) => patch(changeDuration(form, { ends }))} error={errors.ends_on} />
          </FormCell>
        </FormPair>
        <TextField label="Thời gian đào tạo (ngày)" placeholder="Nhập để tự tính ngày bế giảng" keyboardType="number-pad" maxLength={3} value={form.days} onChangeText={(days) => patch(changeDuration(form, { days }))} />
        <Hint>{`Nhập ngày khai giảng đã báo lên Sở. Số ngày tính cả ngày đầu và ngày cuối.${program ? ` Khóa ${program.label} không quá ${program.max_days} ngày, gồm cả ôn tập, kiểm tra và nghỉ lễ.` : ''}`}</Hint>
        <SelectField label="Trạng thái" value={form.status} onChange={(value) => patch({ status: value as CourseForm['status'] })} options={COURSE_STATUSES} error={errors.status} />
      </FormStack>
    </Section>
  );
}

export function CourseStudentsSection({ form, patch, errors, program }: CourseSectionProps) {
  const summary = studentTotal(form);
  return (
    <Section title="Số học viên theo cách học lý thuyết">
      <FormStack>
        <TextField label="Học tập trung" placeholder="0" keyboardType="number-pad" maxLength={4} value={form.classStudents} onChangeText={(classStudents) => patch({ classStudents })} error={errors.class_theory_students} />
        <TextField
          label={program?.is_motorcycle ? 'Tự học' : 'Từ xa / tự học có hướng dẫn'}
          placeholder="0"
          keyboardType="number-pad"
          maxLength={4}
          value={form.remoteStudents}
          onChangeText={(remoteStudents) => patch({ remoteStudents })}
          error={errors.remote_theory_students}
        />
        <Rows>
          <Row label="Tổng số học viên" value={String(summary.total)} />
          <Row label="Hình thức đào tạo" value={summary.form} />
        </Rows>
      </FormStack>
    </Section>
  );
}

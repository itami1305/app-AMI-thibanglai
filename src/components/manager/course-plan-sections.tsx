import type { CourseCount, CourseDate } from '@/api/manager';
import { Section } from '@/components/ui/card';
import { DateField } from '@/components/ui/date-field';
import { FormCell, FormPair, FormStack } from '@/components/ui/form-stack';
import { Hint } from '@/components/ui/hint';
import { Row, Rows } from '@/components/ui/rows';
import { TextField } from '@/components/ui/text-field';
import { number } from '@/utils/format';
import type { CourseSectionProps } from './course-info-sections';

type Pair<K> = [{ key: K; label: string }, { key: K; label: string }];

const tests: Pair<CourseDate> = [
  { key: 'theory_test_on', label: 'Ngày KT lý thuyết' },
  { key: 'practice_test_on', label: 'Ngày KT thực hành' },
];
const schedule: Pair<CourseDate>[] = [
  [
    { key: 'public_starts_on', label: 'Khai giảng' },
    { key: 'roster_closes_on', label: 'Chốt khóa' },
  ],
  [
    { key: 'basic_yard_on', label: 'Học sân thô' },
    { key: 'dat_starts_on', label: 'Chạy DAT' },
  ],
  [
    { key: 'figure_yard_on', label: 'Tập sa hình' },
    { key: 'exam_expected_on', label: 'Sát hạch dự kiến' },
  ],
];
const staff: Pair<CourseCount>[] = [
  [
    { key: 'course_teachers', label: 'GV của khóa' },
    { key: 'teachers_in_use', label: 'GV đang sử dụng' },
  ],
  [
    { key: 'course_vehicles', label: 'Xe của khóa' },
    { key: 'vehicles_in_use', label: 'Xe đang sử dụng' },
  ],
];

type Fields = Pick<CourseSectionProps, 'form' | 'patch' | 'errors'>;

const DatePair = ({ pair, form, patch, errors }: Fields & { pair: Pair<CourseDate> }) => (
  <FormPair>
    {pair.map(({ key, label }) => (
      <FormCell key={key}>
        <DateField label={label} value={form[key]} onChange={(value) => patch({ [key]: value })} error={errors[key]} />
      </FormCell>
    ))}
  </FormPair>
);

/** Số và ngày của Báo cáo đăng ký khóa (Mẫu số 01). */
export function CourseReportSection({ form, patch, errors, program }: CourseSectionProps) {
  return (
    <Section title="Báo cáo đăng ký khóa">
      <FormStack>
        <FormPair>
          <FormCell>
            <TextField label="Số báo cáo" placeholder="Có thể để trống" maxLength={50} value={form.reportNo} onChangeText={(reportNo) => patch({ reportNo })} error={errors.report_no} />
          </FormCell>
          <FormCell>
            <DateField label="Ngày báo cáo" value={form.reportedOn} onChange={(reportedOn) => patch({ reportedOn })} error={errors.reported_on} />
          </FormCell>
        </FormPair>
        <Hint>{program?.is_motorcycle ? 'Gửi Sở Xây dựng ngay trong ngày khai giảng.' : 'Gửi Sở Xây dựng trong 07 ngày làm việc kể từ ngày khai giảng.'}</Hint>
      </FormStack>
    </Section>
  );
}

/** Kế hoạch đào tạo (Mẫu số 03): khối lượng, ngày kiểm tra, giáo viên và xe. */
export function CoursePlanSection({ form, patch, errors, school, program }: CourseSectionProps) {
  const teachers = (school.theory_teacher_count ?? 0) + (school.practice_teacher_count ?? 0);
  return (
    <Section title="Kế hoạch đào tạo">
      <FormStack>
        {program ? (
          <Rows>
            <Row label="Lý thuyết tối thiểu" value={`${program.theory_hours} giờ`} />
            <Row label="Thực hành tối thiểu" value={`${program.practice_hours} giờ${program.practice_km ? `, ${number(program.practice_km)} km` : ''}`} />
          </Rows>
        ) : (
          <Hint>Chọn hạng đào tạo để xem số giờ tối thiểu.</Hint>
        )}
        <DatePair pair={tests} form={form} patch={patch} errors={errors} />
        {staff.map((pair) => (
          <FormPair key={pair[0].key}>
            {pair.map(({ key, label }) => (
              <FormCell key={key}>
                <TextField label={label} placeholder="0" keyboardType="number-pad" maxLength={4} value={form[key]} onChangeText={(value) => patch({ [key]: value })} error={errors[key]} />
              </FormCell>
            ))}
          </FormPair>
        ))}
        <Hint>{`Trường hiện có ${teachers} giáo viên, ${school.practice_vehicle_count ?? 0} xe tập lái. Sửa trong thông tin trường.`}</Hint>
      </FormStack>
    </Section>
  );
}

export function CourseScheduleSection({ form, patch, errors }: CourseSectionProps) {
  return (
    <Section title="Lịch hiện cho học viên">
      <FormStack>
        {schedule.map((pair) => (
          <DatePair key={pair[0].key} pair={pair} form={form} patch={patch} errors={errors} />
        ))}
        <Hint>Khai giảng để trống thì học viên thấy ngày đã báo Sở. Ngày chốt khóa chỉ để ghi nhớ, học viên không thấy.</Hint>
      </FormStack>
    </Section>
  );
}

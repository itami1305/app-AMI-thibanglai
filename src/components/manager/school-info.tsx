import type { School } from '@/api/manager';
import { Section } from '@/components/ui/card';
import { Row, Rows } from '@/components/ui/rows';
import { fullDate, number } from '@/utils/format';

const count = (value: number | null, unit = '') => (value === null ? null : `${number(value)}${unit}`);

/** Thông tin trường, chỉ để xem. */
export function SchoolInfo({ school }: { school: School }) {
  return (
    <>
      <Section title={school.name}>
        <Rows>
          <Row label="Loại" value={school.type_label} />
          <Row label="Người đại diện" value={school.representative} />
          <Row label="Điện thoại" value={school.phone} />
          <Row label="Email" value={school.email} />
          <Row label="Website" value={school.website} />
          <Row label="Địa chỉ" value={school.address} />
        </Rows>
      </Section>
      <Section title="Giấy phép đào tạo">
        <Rows>
          <Row label="Số giấy phép" value={school.training_license_no} />
          <Row label="Ngày cấp" value={school.training_license_issued_at && fullDate(school.training_license_issued_at)} />
          <Row label="Hết hạn" value={school.training_license_expires_at && fullDate(school.training_license_expires_at)} />
        </Rows>
      </Section>
      <Section title="Cơ sở vật chất">
        <Rows>
          <Row label="Diện tích sân tập" value={count(school.yard_area, ' m²')} />
          <Row label="Số xe tập lái" value={count(school.practice_vehicle_count)} />
          <Row label="Số cabin học lái" value={count(school.simulator_count)} />
          <Row label="Số giáo viên lý thuyết" value={count(school.theory_teacher_count)} />
          <Row label="Số giáo viên thực hành" value={count(school.practice_teacher_count)} />
          <Row label="Thiết bị DAT" value={school.has_dat ? 'Có' : 'Không'} />
        </Rows>
      </Section>
    </>
  );
}

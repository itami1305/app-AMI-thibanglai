import type { Place } from '@/api/manager';
import { SelectField } from '@/components/ui/select-field';
import { AsyncView } from '@/components/layout/async-view';
import { useApi } from '@/hooks/use-api';

interface Props {
  province: string | null;
  ward: string | null;
  onChange: (next: { province_code: string | null; ward_id: string | null }) => void;
  errors: Record<string, string>;
}

const options = (places: Place[]) => places.map(({ code, name }) => ({ value: code, label: name }));

/** Chọn tỉnh/thành rồi xã/phường từ bộ dữ liệu địa chỉ của máy chủ. */
export function AddressPicker({ province, ward, onChange, errors }: Props) {
  const provinces = useApi<Place[]>('/teacher/school/provinces', 'tải tỉnh/thành');
  const wards = useApi<Place[]>(province ? `/teacher/school/wards?province=${encodeURIComponent(province)}` : null, 'tải xã/phường');
  return (
    <>
      <AsyncView state={provinces}>
        {(items) => <SelectField label="Tỉnh/thành" value={province} options={options(items)} onChange={(code) => onChange({ province_code: code, ward_id: code === province ? ward : null })} error={errors.province_code} />}
      </AsyncView>
      {province ? (
        <AsyncView state={wards}>
          {(items) => <SelectField label="Xã/phường" value={ward} options={options(items)} onChange={(code) => onChange({ province_code: province, ward_id: code })} error={errors.ward_id} />}
        </AsyncView>
      ) : null}
    </>
  );
}

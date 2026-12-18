import type { Lead } from '@/api/guest';
import { Sheet } from '@/components/ui/sheet';
import { LeadForm } from './lead-form';

export interface LeadTarget {
  title: string;
  subtitle?: string;
  submitLabel: string;
  extra?: Pick<Lead, 'course' | 'package' | 'exam_school_id'>;
}

export const CONTACT: LeadTarget = { title: 'Liên Hệ Tư Vấn', subtitle: 'AMI sẽ gọi lại để tư vấn miễn phí.', submitLabel: 'Nhận Tư Vấn' };

/** Bảng trượt xin tư vấn; mở khi có target. */
export function LeadSheet({ target, onClose }: { target: LeadTarget | null; onClose: () => void }) {
  return (
    <Sheet visible={target !== null} title={target?.title ?? ''} subtitle={target?.subtitle} onClose={onClose}>
      {target ? <LeadForm submitLabel={target.submitLabel} extra={target.extra} onSent={onClose} /> : null}
    </Sheet>
  );
}

import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { FaIcon, type FaIconName } from '@/components/ui/fa-icon';
import { cardShadow, colors, rs, useRoleTheme } from '@/theme';
import { openGuest } from './guest-nav';
import { BlockTitle } from './page-title';

const COURSES: { icon: FaIconName; title: string; text: string; href: string }[] = [
  { icon: 'motorcycle', title: 'Hạng A1, A', text: 'Bằng lái xe mô tô 2 bánh', href: '/guest/courses' },
  { icon: 'car', title: 'Hạng B', text: 'Ô tô số tự động & số sàn đến 8 chỗ', href: '/guest/courses' },
  { icon: 'truck', title: 'Hạng C1, C, D', text: 'Xe tải & xe khách chuyên nghiệp', href: '/guest/courses' },
  { icon: 'file-lines', title: 'Ôn 600 câu', text: 'Bộ đề chuẩn, chấm điểm tự động', href: '/guest/exam' },
];

const REASONS: [FaIconName, string, string][] = [
  ['hand-holding-dollar', 'Học phí trọn gói - Không phát sinh', 'Cam kết minh bạch bằng hợp đồng. Đã bao gồm lệ phí hồ sơ, xăng xe, sân bãi, giáo viên và lệ phí thi tốt nghiệp.'],
  ['calendar-check', 'Tự chọn lịch học cả Thứ 7 & CN', 'Học viên chủ động đặt lịch thực hành 1 thầy 1 trò theo khung giờ rảnh mà không mất thêm phụ phí cuối tuần.'],
  ['laptop-code', 'Công nghệ ôn luyện thông minh', 'Thi thử trực tuyến 600 câu hỏi, chấm điểm tự động và kho mẹo ghi nhớ giúp bạn tự tin bước vào kỳ thi.'],
];

const STORIES: [FaIconName, string, string][] = [
  ['car', 'Một buổi học diễn ra thế nào?', 'Xem không gian học, xe tập và quá trình luyện tập thực tế khi có tư liệu xác thực.'],
  ['clipboard-check', 'Ngày thi và kết quả', 'Câu chuyện thi đỗ, thi trượt và cách chuẩn bị lại; không hứa hẹn kết quả chắc chắn.'],
  ['comments', 'Đánh giá của học viên', 'Các nhận xét có nguồn, hạng bằng, khu vực và thời điểm học sẽ được hiển thị tại đây.'],
];

function CardFoot({ title, center }: { title: string; center?: boolean }) {
  return (
    <LinearGradient colors={['#ad0909', '#7d0000']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.foot}>
      <AppText size={14} weight={700} color={colors.white} align={center ? 'center' : 'left'}>
        {title.toLocaleUpperCase('vi')}
      </AppText>
    </LinearGradient>
  );
}

export function HomeCourses() {
  const { accent, light } = useRoleTheme();
  return (
    <View>
      <BlockTitle title="1) Khóa học & hạng bằng" />
      <View style={styles.grid}>
        {COURSES.map(({ icon, title, text, href }) => (
          <Pressable key={title} accessibilityRole="link" accessibilityLabel={`${title}. ${text}`} onPress={() => openGuest(href)} style={[styles.card, styles.course]}>
            <View style={styles.courseBody}>
              <View style={[styles.round, { backgroundColor: light }]}>
                <FaIcon name={icon} size={28} color={accent} />
              </View>
              <AppText size={12.5} align="center" color={colors.muted}>
                {text}
              </AppText>
            </View>
            <CardFoot title={title} center />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function HomeReasons() {
  const { accent } = useRoleTheme();
  return (
    <View>
      <BlockTitle title="3) Tại sao nên chọn AMI?" />
      <View style={styles.list}>
        {REASONS.map(([icon, title, text]) => (
          <View key={title} style={[styles.card, styles.reason, { borderTopColor: accent }]}>
            <View style={styles.reasonHead}>
              <View style={[styles.square, { backgroundColor: accent }]}>
                <FaIcon name={icon} size={20} color={colors.white} />
              </View>
              <AppText size={14.5} weight={700} color="#111827" style={styles.fill}>
                {title.toLocaleUpperCase('vi')}
              </AppText>
            </View>
            <AppText size={14} color="#374151" style={styles.text}>
              {text}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

export function HomeExperience() {
  const { accent } = useRoleTheme();
  return (
    <View>
      <BlockTitle title="4) Trải nghiệm học & thi" />
      <AppText size={14.5} color="#374151" style={[styles.text, styles.lead]}>
        Tìm hiểu buổi học thực hành, cách ôn thi và cả trải nghiệm sau khi đỗ hoặc trượt. Video, hình ảnh và đánh giá của học viên sẽ được đăng khi đã xác minh và được đồng ý chia sẻ.
      </AppText>
      <View style={styles.list}>
        {STORIES.map(([icon, title, text]) => (
          <View key={title} style={styles.card}>
            <View style={styles.story}>
              <FaIcon name={icon} size={24} color={accent} />
              <AppText size={14} color="#374151" style={styles.text}>
                {text}
              </AppText>
            </View>
            <CardFoot title={title} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: rs(12) },
  list: { gap: rs(18) },
  card: { backgroundColor: colors.white, borderRadius: rs(12), overflow: 'hidden', ...cardShadow },
  course: { width: '48.3%' },
  courseBody: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: rs(12), paddingHorizontal: rs(12), paddingVertical: rs(24) },
  round: { width: rs(64), height: rs(64), borderRadius: rs(32), alignItems: 'center', justifyContent: 'center' },
  foot: { paddingHorizontal: rs(14), paddingVertical: rs(12) },
  reason: { borderTopWidth: 4, padding: rs(22), gap: rs(12) },
  reasonHead: { flexDirection: 'row', alignItems: 'center', gap: rs(12) },
  square: { width: rs(44), height: rs(44), borderRadius: rs(8), alignItems: 'center', justifyContent: 'center' },
  fill: { flex: 1 },
  text: { lineHeight: rs(22) },
  lead: { marginBottom: rs(18) },
  story: { padding: rs(20), gap: rs(12) },
});

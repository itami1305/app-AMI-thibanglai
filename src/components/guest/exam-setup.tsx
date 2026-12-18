import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { LicenseClass } from '@/api/guest';
import { AppText } from '@/components/ui/app-text';
import { FaIcon, type FaIconName } from '@/components/ui/fa-icon';
import { SelectField } from '@/components/ui/select-field';
import { cardShadow, colors, redGradient, rs, useRoleTheme } from '@/theme';
import { GuestButton } from './guest-button';

type Mode = 'study' | 'exam';

const MODES: { value: Mode; icon: FaIconName; title: string; text: string }[] = [
  { value: 'study', icon: 'book-open', title: 'Ôn thi', text: 'Học lần lượt từng câu. Chọn đáp án là hiện ngay đúng/sai và mẹo AMI.' },
  { value: 'exam', icon: 'stopwatch', title: 'Thi thử', text: 'Đề ngẫu nhiên theo cấu trúc sát hạch, có giờ, có câu điểm liệt. Không hiện đáp án cho đến khi nộp bài.' },
];

function Step({ number, title }: { number: number; title: string }) {
  const { accent } = useRoleTheme();
  return (
    <AppText size={15.5} weight={700}>
      <AppText size={15.5} weight={700} color={accent}>{`${number}. `}</AppText>
      {title}
    </AppText>
  );
}

/** Chọn hạng bằng, hình thức và chuyên đề như trang Thi thử của website. */
export function ExamSetup({ classes }: { classes: LicenseClass[] }) {
  const { accent, light } = useRoleTheme();
  const [code, setCode] = useState(() => (classes.find((item) => item.code === 'B') ?? classes[0])?.code ?? '');
  const [mode, setMode] = useState<Mode>('study');
  const [topic, setTopic] = useState('all');
  const current = classes.find((item) => item.code === code);
  if (!current) return null;

  const topics = [
    { value: 'all', label: `Toàn bộ ${current.question_total} câu` },
    { value: 'critical', label: `Câu điểm liệt (${current.critical_total} câu)` },
    ...current.chapters.map((chapter) => ({ value: String(chapter.number), label: `${chapter.name} (${chapter.total} câu)` })),
  ];
  const selected = topics.find((item) => item.value === topic) ?? topics[0]!;
  const chosen = { backgroundColor: light, borderColor: accent };

  const start = () => {
    if (mode === 'exam') return router.navigate({ pathname: '/guest/exam/mock', params: { class: code } });
    const filter = selected.value === 'critical' ? { filter: 'critical' } : selected.value === 'all' ? { filter: 'all' } : { filter: 'all', chapter: selected.value };
    router.navigate({ pathname: '/guest/exam/practice', params: { class: code, title: selected.label, ...filter } });
  };

  return (
    <View style={styles.card}>
      <LinearGradient colors={redGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.head}>
        <View style={styles.pill}>
          <AppText size={11.5} weight={700} color={colors.white}>
            BỘ 600 CÂU HỎI – CỤC CSGT
          </AppText>
        </View>
        <AppText accessibilityRole="header" size={20} weight={700} color={colors.white}>
          Ôn Thi & Thi Thử Lý Thuyết
        </AppText>
      </LinearGradient>
      <View style={styles.body}>
        <Step number={1} title="Chọn hạng giấy phép lái xe" />
        <View style={styles.grid}>
          {classes.map((item) => (
            <Pressable key={item.code} accessibilityRole="radio" accessibilityState={{ checked: item.code === code }} onPress={() => setCode(item.code)} style={[styles.choice, styles.half, item.code === code && chosen]}>
              <AppText size={15} weight={700} color={item.code === code ? accent : '#111827'}>{`Hạng ${item.name}`}</AppText>
              <AppText size={12} color={colors.muted}>
                {item.description}
              </AppText>
            </Pressable>
          ))}
        </View>
        <Step number={2} title="Chọn hình thức" />
        {MODES.map(({ value, icon, title, text }) => (
          <Pressable key={value} accessibilityRole="radio" accessibilityState={{ checked: mode === value }} onPress={() => setMode(value)} style={[styles.choice, mode === value && chosen]}>
            <View style={styles.mode}>
              <FaIcon name={icon} size={16} color={accent} />
              <AppText size={15} weight={700}>
                {title}
              </AppText>
            </View>
            <AppText size={13.5} color={colors.muted}>
              {text}
            </AppText>
          </Pressable>
        ))}
        {mode === 'study' ? (
          <>
            <Step number={3} title="Ôn theo chuyên đề" />
            <SelectField label="Chuyên đề" value={selected.value} onChange={setTopic} options={topics} />
          </>
        ) : (
          <View style={styles.info}>
            <AppText size={13.5} color="#374151">{`Đề ${current.total} câu trong ${current.minutes} phút. Đạt khi đúng từ ${current.pass_score} câu và không sai câu điểm liệt.`}</AppText>
          </View>
        )}
        <GuestButton title="Bắt đầu" icon="play" onPress={start} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.white, borderRadius: rs(16), overflow: 'hidden', ...cardShadow },
  head: { padding: rs(22), gap: rs(8) },
  pill: { alignSelf: 'flex-start', borderRadius: rs(20), paddingHorizontal: rs(12), paddingVertical: rs(4), backgroundColor: 'rgba(255, 255, 255, 0.2)' },
  body: { padding: rs(20), gap: rs(14) },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: rs(12) },
  choice: { borderWidth: 2, borderColor: '#e5e7eb', borderRadius: rs(12), padding: rs(13), gap: rs(3) },
  half: { width: '48%' },
  mode: { flexDirection: 'row', alignItems: 'center', gap: rs(8) },
  info: { padding: rs(14), borderRadius: rs(12), borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#f9fafb' },
});

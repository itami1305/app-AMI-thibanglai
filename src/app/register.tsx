import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { RegistrationOptions } from '@/api/teacher';
import { PasswordField, PhoneField } from '@/components/auth/fields';
import { LoginButton } from '@/components/auth/login-button';
import { AsyncView } from '@/components/layout/async-view';
import { FormScroll } from '@/components/layout/form-scroll';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Choice } from '@/components/ui/choice';
import { FieldError } from '@/components/ui/field-error';
import { FormFooter } from '@/components/ui/form-footer';
import { LinkButton } from '@/components/ui/link-button';
import { SelectField } from '@/components/ui/select-field';
import { TextField } from '@/components/ui/text-field';
import { useAction } from '@/hooks/use-action';
import { useApi } from '@/hooks/use-api';
import { registerTeacher } from '@/services/auth';
import { colors, RoleContext, roleThemes } from '@/theme';
import { openPrivacyPolicy } from '@/utils/links';

const empty = { name: '', phone: '', email: '', password: '', vehicle_plate: '', vehicle_type: '' };

export default function RegisterScreen() {
  const options = useApi<RegistrationOptions>('/registration-options', 'tải danh sách trường');
  const [form, setForm] = useState(empty);
  const [school, setSchool] = useState<string | null>(null);
  const [classes, setClasses] = useState<string[]>([]);
  const action = useAction('đăng ký giáo viên', registerTeacher);
  const set = (key: keyof typeof empty) => (value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = () => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Cần nhập họ tên.';
    if (!form.phone.trim()) errors.phone = 'Cần nhập số điện thoại.';
    if (form.password.length < 8) errors.password = 'Mật khẩu cần ít nhất 8 ký tự.';
    if (!school) errors.exam_school_id = 'Cần chọn trường.';
    if (classes.length === 0) errors.license_classes = 'Cần chọn ít nhất một hạng.';
    if (Object.keys(errors).length > 0) return action.setErrors(errors);
    void action.run({
      ...form,
      email: form.email.trim() || null,
      vehicle_plate: form.vehicle_plate.trim() || null,
      vehicle_type: form.vehicle_type.trim() || null,
      exam_school_id: Number(school),
      license_classes: classes,
    });
  };

  return (
    <RoleContext.Provider value={roleThemes.teacher}>
      <SafeAreaView style={styles.root}>
        <FormScroll>
          <View>
            <AppText size={20} weight={700}>
              Đăng ký giáo viên
            </AppText>
            <AppText color={colors.muted}>Giáo viên điều hành của trường hoặc AMI duyệt hồ sơ trước khi bạn khai ca dạy.</AppText>
          </View>
          <TextField label="Họ và tên" value={form.name} onChangeText={set('name')} autoComplete="name" error={action.errors.name} />
          <PhoneField value={form.phone} onChangeText={set('phone')} error={action.errors.phone} />
          <PasswordField value={form.password} onChangeText={set('password')} error={action.errors.password} autoComplete="new-password" />
          <TextField label="Email (không bắt buộc)" value={form.email} onChangeText={set('email')} keyboardType="email-address" autoCapitalize="none" error={action.errors.email} />
          <AsyncView state={options} empty={({ schools }) => schools.length === 0 && 'Chưa có trường nào. Vui lòng gọi AMI.'}>
            {({ schools, license_classes }) => (
              <>
                <SelectField label="Trường" value={school} onChange={setSchool} options={schools.map((item) => ({ value: String(item.id), label: item.name, detail: item.province }))} error={action.errors.exam_school_id} />
                <AppText weight={600}>Hạng được dạy</AppText>
                <Choice
                  multiple
                  columns={4}
                  options={license_classes.map(({ code }) => ({ value: code, label: code }))}
                  selected={classes}
                  onToggle={(code) => setClasses((list) => (list.includes(code) ? list.filter((item) => item !== code) : [...list, code]))}
                />
                <FieldError message={action.errors.license_classes} />
              </>
            )}
          </AsyncView>
          <TextField label="Biển số xe (không bắt buộc)" value={form.vehicle_plate} onChangeText={set('vehicle_plate')} autoCapitalize="characters" error={action.errors.vehicle_plate} />
          <TextField label="Loại xe (không bắt buộc)" placeholder="Ví dụ: Số sàn" value={form.vehicle_type} onChangeText={set('vehicle_type')} error={action.errors.vehicle_type} />
          <FormFooter errors={action.errors}>
            <LinkButton title="Khi gửi đăng ký, bạn đồng ý với Chính sách bảo mật" onPress={() => void openPrivacyPolicy()} />
            <LoginButton title="GỬI ĐĂNG KÝ" busy={action.busy} onPress={submit} />
          </FormFooter>
          <Button title="Về đăng nhập" variant="outline" onPress={() => (router.canGoBack() ? router.back() : router.replace('/login'))} />
        </FormScroll>
      </SafeAreaView>
    </RoleContext.Provider>
  );
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: colors.white } });

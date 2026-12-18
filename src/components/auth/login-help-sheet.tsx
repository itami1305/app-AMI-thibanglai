import { useAppConfig } from '@/components/layout/app-gate';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import { callPhone } from '@/utils/links';

export type LoginHelp = 'password' | 'register';

interface Props {
  /** null thì đóng. */
  help: LoginHelp | null;
  onClose: () => void;
}

/** Hướng dẫn gọi AMI khi quên mật khẩu hoặc chưa có tài khoản học viên. */
export function LoginHelpSheet({ help, onClose }: Props) {
  const config = useAppConfig();
  return (
    <Sheet visible={help !== null} title={help === 'password' ? 'Quên mật khẩu' : 'Tài khoản học viên'} onClose={onClose}>
      <AppText>
        {help === 'password'
          ? 'Gọi AMI để được xác minh và cấp lại mật khẩu.'
          : 'AMI cấp tài khoản khi bạn ghi danh khóa học. Nếu đã ghi danh mà chưa có tài khoản, vui lòng gọi AMI.'}
      </AppText>
      {config?.hotline ? <Button title={`Gọi ${config.hotline}`} icon="goi" onPress={() => callPhone(config.hotline ?? '')} /> : null}
    </Sheet>
  );
}

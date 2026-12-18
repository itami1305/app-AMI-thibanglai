// Kiểm tra trước khi phát hành rồi gọi EAS Build. Dùng: npm run release:android | release:ios | release:preview | release:check
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const targets = {
  android: ['build', '-p', 'android', '--profile', 'production'],
  ios: ['build', '-p', 'ios', '--profile', 'production'],
  preview: ['build', '-p', 'android', '--profile', 'preview'],
  check: null,
};
const target = process.argv[2];
if (!(target in targets)) {
  console.error(`Cần chọn một trong: ${Object.keys(targets).join(', ')}.`);
  process.exit(1);
}

const url = JSON.parse(readFileSync(new URL('../eas.json', import.meta.url), 'utf8')).build.base.env.EXPO_PUBLIC_API_URL.replace(/\/+$/, '');
const fail = (message) => {
  console.error(`\nDỪNG: ${message}\n`);
  process.exit(1);
};

if (!/^https:\/\/(?!localhost|127\.|10\.|192\.168\.)[^/]+\.[^/]+$/.test(url)) {
  fail(`eas.json, mục build.base.env.EXPO_PUBLIC_API_URL phải là địa chỉ HTTPS công khai của web Laravel (đang là "${url}").`);
}
for (const path of ['/v1/app/config', '/chinh-sach-bao-mat', '/xoa-tai-khoan']) {
  const status = await fetch(url + path).then((response) => response.status, (error) => error.cause?.code ?? error.message);
  if (status !== 200) fail(`${url}${path} chưa mở được (${status}). Đưa Laravel bản mới lên máy chủ rồi chạy lại.`);
  console.log(`Đạt: ${url}${path}`);
}

if (targets[target]) {
  // Thư mục này không có git riêng nên EAS cần EAS_NO_VCS để tự đóng gói theo .gitignore.
  const { status } = spawnSync('eas', targets[target], { stdio: 'inherit', shell: true, env: { ...process.env, EAS_NO_VCS: '1' } });
  process.exit(status ?? 1);
}

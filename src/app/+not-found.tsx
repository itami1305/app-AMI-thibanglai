import { Redirect } from 'expo-router';

/** Liên kết sai hoặc màn không thuộc vai trò hiện tại: về màn đầu. */
export default function NotFound() {
  return <Redirect href="/" />;
}

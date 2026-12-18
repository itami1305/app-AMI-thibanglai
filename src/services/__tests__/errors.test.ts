import { AppError, connectErrors, handleError, logError, flushLogs, maskSensitive } from '../errors';
import { storage } from '../storage';
import { toastStore } from '../toast';

const fetchMock = jest.fn();

beforeEach(async () => {
  await storage.remove('client_logs');
  fetchMock.mockReset().mockResolvedValue({ ok: true, status: 200 });
  global.fetch = fetchMock;
  toastStore.set(null);
});

const sentLogs = () => JSON.parse(fetchMock.mock.calls[0][1].body).logs;

it('hiện lỗi người dùng nhưng không ghi log', async () => {
  handleError(new AppError('session_full', 'Ca này đã đủ người.', 409), { action: 'đặt lịch' });
  await flushLogs();
  expect(toastStore.get()).toMatchObject({ message: 'Ca này đã đủ người.', tone: 'error' });
  expect(fetchMock).not.toHaveBeenCalled();
});

it('đổi lỗi lạ thành câu dễ hiểu và gửi chi tiết về máy chủ', async () => {
  const error = handleError(new TypeError('x is undefined'), { action: 'mở trang chủ' });
  await flushLogs();
  expect(error.message).toBe('Ứng dụng gặp lỗi. Vui lòng thử lại.');
  expect(sentLogs()[0]).toMatchObject({ code: 'app_error', action: 'mở trang chủ', level: 'error' });
  expect(sentLogs()[0].message).toContain('x is undefined');
  expect(await storage.get('client_logs')).toEqual([]);
});

it('giữ log trên máy khi mất mạng và gửi lại sau', async () => {
  fetchMock.mockRejectedValueOnce(new Error('offline'));
  await logError(new AppError('server_error', 'Lỗi', 500), 'tải');
  expect(await storage.get('client_logs')).toHaveLength(1);
  await flushLogs();
  expect(await storage.get('client_logs')).toEqual([]);
});

it('đăng xuất khi token hết hạn', () => {
  const onUnauthenticated = jest.fn();
  connectErrors({ getToken: () => null, onUnauthenticated });
  handleError(new AppError('unauthenticated', 'Phiên đã hết hạn.', 401), { action: 'tải' });
  expect(onUnauthenticated).toHaveBeenCalledTimes(1);
});

it('che số điện thoại và token trong log', () => {
  expect(maskSensitive('gọi 0912345678, Bearer 12|abc')).toBe('gọi [số đã ẩn], Bearer [ẩn]');
});

import { api, getApiToken, setApiToken } from '../api';
import { deleteAccount, login } from '../auth';
import { secureStorage, storage } from '../storage';

const fetchMock = jest.fn();
const reply = (status: number, body: unknown) => fetchMock.mockResolvedValue({ ok: status < 400, status, json: async () => body });

beforeEach(() => {
  global.fetch = fetchMock.mockReset();
  setApiToken('abc');
});

it('gửi token và trả đúng khung dữ liệu', async () => {
  reply(200, { data: { id: 1 }, message: null, meta: {} });
  await expect(api.get('/me')).resolves.toEqual({ data: { id: 1 }, message: null, meta: {} });
  expect(fetchMock).toHaveBeenCalledWith('http://api.test:8300/v1/app/me', expect.objectContaining({ headers: expect.objectContaining({ Authorization: 'Bearer abc' }) }));
});

it('đổi lỗi của máy chủ thành AppError', async () => {
  reply(422, { error: { code: 'validation_failed', message: 'Dữ liệu chưa đúng.', details: { phone: ['Sai số.'] }, request_id: 'r1' } });
  await expect(api.post('/auth/login', {})).rejects.toMatchObject({ code: 'validation_failed', status: 422, details: { phone: ['Sai số.'] }, requestId: 'r1', expected: true });
});

it('xóa tài khoản: sai mật khẩu thì giữ phiên, đúng thì gỡ hết dấu vết trên máy', async () => {
  const session = { token: 'abc', account: { id: 1, role: 'teacher', name: 'A' } };
  reply(200, { data: session, message: null, meta: {} });
  await login('teacher', '0900000000', 'x');

  reply(422, { error: { code: 'validation_failed', message: 'Mật khẩu không đúng.', details: { password: ['Mật khẩu không đúng.'] } } });
  await expect(deleteAccount('sai')).rejects.toMatchObject({ code: 'validation_failed' });
  expect(await secureStorage.get('session')).not.toBeNull();

  reply(200, { data: null, message: 'Đã xóa tài khoản.', meta: {} });
  await deleteAccount('dung');
  expect(fetchMock).toHaveBeenLastCalledWith('http://api.test:8300/v1/app/me', expect.objectContaining({ method: 'DELETE', body: JSON.stringify({ password: 'dung' }) }));
  expect(await secureStorage.get('session')).toBeNull();
  expect(await storage.get('has_logged_in')).toBeNull();
  expect(getApiToken()).toBeNull();
});

it('báo lỗi mạng', async () => {
  fetchMock.mockRejectedValue(new TypeError('Network request failed'));
  await expect(api.get('/me')).rejects.toMatchObject({ code: 'network_error', expected: false });
});

it('báo lỗi khi máy chủ không trả JSON', async () => {
  fetchMock.mockResolvedValue({ ok: false, status: 502, json: async () => JSON.parse('<html>') });
  await expect(api.get('/me')).rejects.toMatchObject({ code: 'invalid_response', status: 502 });
});

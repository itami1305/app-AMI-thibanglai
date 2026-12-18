import * as DocumentPicker from 'expo-document-picker';

import { AppError } from '@/services/errors';

const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const LIMIT = 10 * 1024 * 1024;

/** Mở bộ chọn tệp. Trả form để gửi, null khi người dùng hủy. */
export async function pickDocument(type: string): Promise<FormData | null> {
  const picked = await DocumentPicker.getDocumentAsync({ type: TYPES, copyToCacheDirectory: true });
  const asset = picked.assets?.[0];
  if (picked.canceled || !asset) return null;
  if (asset.size && asset.size > LIMIT) throw new AppError('file_too_large', 'Tệp lớn hơn 10 MB. Vui lòng chọn tệp nhỏ hơn.', 400);

  const form = new FormData();
  form.append('type', type);
  // Trên điện thoại, React Native nhận tệp dạng {uri, name, type}; bản web cần đối tượng File.
  form.append('file', asset.file ?? ({ uri: asset.uri, name: asset.name, type: asset.mimeType ?? 'application/octet-stream' } as unknown as Blob));
  return form;
}

import { cookies } from 'next/headers';
import { FLASH_COOKIE, type FlashKey } from '@lib/flash';

/** Server action / route handler only. Readable by the client on purpose. */
export async function setFlash(key: FlashKey) {
  (await cookies()).set(FLASH_COOKIE, key, {
    maxAge: 60,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}

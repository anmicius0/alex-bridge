import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { siteName } from '@lib/site';

/** Shared Open Graph card: GOV.UK-style blue header bar and hero (see DESIGN.md). */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const fontDir = join(process.cwd(), 'src/assets/og');
const fonts = Promise.all([
  readFile(join(fontDir, 'new-transport-regular.ttf')),
  readFile(join(fontDir, 'new-transport-bold.ttf')),
]);

const blue = '#1d70b8';
const spade =
  'M16 2C12 8 3 13 3 19.5 3 23.6 6.2 26.5 9.8 26.5c2.2 0 4.1-1 5.2-2.5-.3 2.6-1.4 4.6-3.5 6h9c-2.1-1.4-3.2-3.4-3.5-6 1.1 1.5 3 2.5 5.2 2.5 3.6 0 6.8-2.9 6.8-7C29 13 20 8 16 2Z';

type Card = { title: string; brand?: boolean };

export async function renderOgImage({ title, brand = true }: Card) {
  const [regular, bold] = await fonts;
  // Square crops (WhatsApp, iMessage, X small cards) keep only the central
  // 630px, so every element is centred inside that safe column.
  const titleSize = title.length > 48 ? 56 : title.length > 24 ? 68 : 84;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: blue,
          color: '#fff',
          fontFamily: 'New Transport',
          fontWeight: 700,
          textAlign: 'center',
          borderBottom: '20px solid #d2e2f1',
        }}
      >
        <svg width="96" height="96" viewBox="0 0 32 32">
          <path fill="#fff" d={spade} />
        </svg>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            maxWidth: 580,
            marginTop: 32,
            fontSize: titleSize,
            lineHeight: 1.05,
          }}
        >
          {title}
        </div>
        {brand && (
          <div style={{ fontSize: 34, marginTop: 32, opacity: 0.85 }}>{siteName}</div>
        )}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'New Transport', data: regular, weight: 400, style: 'normal' },
        { name: 'New Transport', data: bold, weight: 700, style: 'normal' },
      ],
    }
  );
}

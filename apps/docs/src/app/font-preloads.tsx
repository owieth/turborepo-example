'use client';

import { preload } from 'react-dom';

export function FontPreloads() {
  for (const font of [
    new URL(
      '@repo/ui/styles/fonts/dm-sans-latin-400-normal.woff2',
      import.meta.url,
    ),
    new URL(
      '@repo/ui/styles/fonts/fraunces-latin-400-normal.woff2',
      import.meta.url,
    ),
  ]) {
    preload(font.pathname, {
      as: 'font',
      type: 'font/woff2',
      crossOrigin: 'anonymous',
    });
  }
  return null;
}

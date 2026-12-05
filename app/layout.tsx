import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Uzay Zone - Cổng trò chơi',
  description: 'Cổng trò chơi vũ trụ miễn phí với 28 trò chơi, hỗ trợ 12 ngôn ngữ.',
  icons: {
    icon: [
      { url: '/logo/favicon.ico' },
      { url: '/logo/favicon-32.png', type: 'image/png' },
      { url: '/logo/favicon-16.png', type: 'image/png' },
      { url: '/logo/favicon.svg', type: 'image/svg+xml' }
    ],
    apple: '/logo/apple-touch-icon.png'
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Nunito:wght@600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

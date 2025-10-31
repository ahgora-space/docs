import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Admin - ahgora.space',
  description: 'Admin panel for ahgora.space',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

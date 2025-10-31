import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ahgora.space',
  description: 'Welcome to ahgora.space monorepo',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

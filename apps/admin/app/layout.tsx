import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'World Clock | Taxi Admin',
  description: 'Current local time across the world.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import './globals.css';
import type { Metadata } from 'next';
import { LanguageProvider } from '@/components/LanguageProvider';

export const metadata: Metadata = {
  title: 'Motorbase — Vehicle & Parts Inventory Platform',
  description: 'Modern multilingual vehicle and parts inventory platform for automotive businesses.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="lv"><body><LanguageProvider>{children}</LanguageProvider></body></html>;
}

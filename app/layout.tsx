import type { Metadata } from 'next';
import './globals.css';
import { brand } from '../lib/content';
export const metadata: Metadata = {
  title: `${brand} | Yazılım ve dijital tasarım`,
  description: 'Web geliştirme, özel yazılım ve arayüz tasarımı.',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="tr"><body>{children}</body></html>;
}

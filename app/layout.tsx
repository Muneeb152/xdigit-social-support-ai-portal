import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import Providers from './providers';
import './globals.css';

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: 'Social Support Application | Government Portal',
  description:
    'Apply for government financial assistance. Multi-step application with AI-powered writing assistance.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={roboto.variable}>
      <body style={{ minHeight: '100vh', backgroundColor: '#F5F7FA' }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

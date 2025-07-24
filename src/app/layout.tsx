import type { Metadata } from 'next';
import { Geist, Geist_Mono, Audiowide } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CallToAction from '@/components/CallToAction';
import PageTransition from '@/components/animations/PageTransition';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const audiowide = Audiowide({
  variable: '--font-audiowide',
  subsets: ['latin'],
  weight: '400',
});

export const metadata: Metadata = {
  title: '株式会社プラスツーシステム - IT導入・DX支援',
  description: '生成AIを活用した低コスト・短納期のWebシステム・モバイルアプリ開発。中小企業のDX・業務効率化を支援します。',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${audiowide.variable} antialiased`}
      >
        <PageTransition>
          <div className="min-h-screen">
            <Header />
            <main>{children}</main>
            <CallToAction />
            <Footer />
          </div>
        </PageTransition>
      </body>
    </html>
  );
}

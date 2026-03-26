import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'PULSE - 투자 스터디',
  description: '시장의 맥박을 짚는 2인 투자 스터디',
  icons: {
    icon: '/pulse-website/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <Navbar />
        <main className="pt-16">{children}</main>
        <footer className="bg-[#1a3a5c] text-center py-10 px-4">
          <div className="flex items-center justify-center space-x-1 mb-3">
            <span className="text-xl font-black tracking-widest text-white">PULSE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
          </div>
          <p className="text-gray-400 text-sm">시장의 맥박을 짚는 2인 투자 스터디</p>
          <p className="text-[#94a3b8] text-xs mt-4">&copy; 2026 PULSE Investment Study Group. All rights reserved.</p>
          <p className="text-[#94a3b8] text-xs mt-1">Developed by 박지현, Tech Lead of PULSE</p>
        </footer>
      </body>
    </html>
  );
}

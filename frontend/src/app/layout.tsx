import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { NotificationBanner } from '@/components/NotificationBanner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Viva GDG - Admin Panel',
  description: 'Event management admin panel for GDG Viva',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-dark-bg text-dark-text`}>
        <Navbar />
        <main className="min-h-screen pt-16">
          {children}
        </main>
        <NotificationBanner />
      </body>
    </html>
  );
}

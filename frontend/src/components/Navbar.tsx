'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-16 px-4 sm:px-6 bg-dark-bg/95 backdrop-blur-md border-b border-dark-border">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 shrink-0">
        <div className="flex gap-0.5">
          <div className="w-2 h-2 rounded-full bg-gdg-blue" />
          <div className="w-2 h-2 rounded-full bg-gdg-red" />
          <div className="w-2 h-2 rounded-full bg-gdg-yellow" />
          <div className="w-2 h-2 rounded-full bg-gdg-green" />
        </div>
        <span className="text-lg font-bold text-white">Viva GDG</span>
      </Link>

      {/* Nav Links */}
      <div className="flex items-center gap-1">
        <Link
          href="/"
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            pathname === '/'
              ? 'bg-gdg-blue/15 text-gdg-blue'
              : 'text-dark-text-secondary hover:text-white hover:bg-dark-card'
          }`}
        >
          Home
        </Link>
        <Link
          href="/admin"
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
            pathname === '/admin'
              ? 'bg-gdg-blue/15 text-gdg-blue'
              : 'text-dark-text-secondary hover:text-white hover:bg-dark-card'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Admin
        </Link>
      </div>
    </nav>
  );
}

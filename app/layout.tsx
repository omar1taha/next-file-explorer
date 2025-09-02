import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';
import { DarkModeToggle } from '@/components/DarkModeToggle';

export const metadata = {
  title: 'File Explorer',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen flex flex-col md:flex-row font-sans bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-100">
        {/* Sidebar */}
        <aside className="w-full md:w-60 bg-white border-r p-4 space-y-4 dark:bg-gray-800 dark:border-gray-700 flex flex-col">
          <div className="pt-4">
            <DarkModeToggle />
          </div>

          <nav className="flex flex-col gap-3">
            <Link
              href="/"
              className="px-3 py-2 rounded hover:bg-blue-50 font-medium transition dark:hover:bg-blue-900"
            >
              📁 My Files
            </Link>
            <Link
              href="/recent"
              className="px-3 py-2 rounded hover:bg-blue-50 font-medium transition dark:hover:bg-blue-900"
            >
              🕒 Recent
            </Link>
          </nav>

        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 overflow-y-auto">{children}</main>
      </body>
    </html>
  );
}

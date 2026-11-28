import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import Link from 'next/link';
import './globals.css';
import { SITE_NAME, SITE_URL } from '@/config/site';
import { NAV } from '@/data/pages';

const font = Manrope({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  openGraph: { siteName: SITE_NAME, type: 'website' },
  verification: {
    google: 'k5Shol8fu6JfRLQRSKHrm4_vUFRmzDkwR5_q9JEaxak',
  },
};

export const viewport: Viewport = { themeColor: '#09090b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${font.className} min-h-screen antialiased`}>
        <header className="border-b border-zinc-800">
          <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <Link href="/" className="font-extrabold text-zinc-50">{SITE_NAME}</Link>
            <ul className="flex flex-wrap gap-1 text-sm font-semibold">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="rounded-md px-3 py-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100">{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        {children}
        <footer className="mt-10 border-t border-zinc-800 py-8 text-center text-xs text-zinc-500">
          <p>Not affiliated with TikTok, Instagram or YouTube. Margins are estimates; always test on your own account.</p>
          <p className="mt-1">© {new Date().getFullYear()} {SITE_NAME}</p>
        </footer>
      </body>
    </html>
  );
}

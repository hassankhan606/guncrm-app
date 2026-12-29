import { RootProvider } from 'fumadocs-ui/provider/next';
import SearchDialog from '@/components/search';
import './global.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_DOCS_URL || 'http://localhost:3000'),
  title: { template: '%s | Gun CRM docs', default: 'Gun CRM docs' },
  description: 'Documentation for Gun CRM, the open-source AI-first CRM.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider search={{ SearchDialog }}>{children}</RootProvider>
      </body>
    </html>
  );
}

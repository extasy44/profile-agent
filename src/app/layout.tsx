import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import './portfolio.css';
import { ThemeProvider } from '@/components/ThemeProvider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Heejun Seo - Engineer & Solutions Architect',
    template: '%s | Heejun Seo',
  },
  description:
    'Heejun Seo builds AI agents, multi-cloud platforms on AWS, Azure and GCP, and modern web products, from whiteboard to production.',
  keywords: ['frontend developer', 'react developer', 'typescript', 'next.js', 'web developer', 'javascript', 'UI/UX', 'accessibility'],
  authors: [{ name: 'Heejun Seo', url: 'https://heejunseo.dev' }],
  creator: 'Heejun Seo',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://heejunseo.dev',
    title: 'Heejun Seo - Engineer & Solutions Architect',
    description: 'Engineer and solutions architect building AI agents, multi-cloud platforms on AWS, Azure and GCP, and modern web products.',
    siteName: 'Heejun Seo Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Heejun Seo - Engineer & Solutions Architect',
    description: 'Engineer and solutions architect across frontend, cloud infrastructure, deployment design and AI.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f5f2' },
    { media: '(prefers-color-scheme: dark)', color: '#161a17' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' data-scroll-behavior='smooth' suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider attribute='class' defaultTheme='system' enableSystem disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

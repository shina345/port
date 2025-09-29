import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Oyebamiji - Full-Stack Web Developer',
  description: 'Experienced full-stack developer specializing in React, Next.js, Node.js, and modern web technologies. Creating digital experiences with creative solutions.',
  keywords: ['web developer', 'full-stack', 'React', 'Next.js', 'TypeScript', 'Node.js', 'JavaScript'],
  authors: [{ name: 'John Doe' }],
  creator: 'paul',
  publisher: 'paul',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://johndoe.dev',
    siteName: 'John Doe Portfolio',
    title: 'John Doe - Full-Stack Web Developer',
    description: 'Experienced full-stack developer creating modern web applications',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Oyebamiji paul- Full-Stack Web Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@yourusername',
    creator: '@yourusername',
    title: 'John Doe - Full-Stack Web Developer',
    description: 'Experienced full-stack developer creating modern web applications',
    images: ['/og-image.jpg'],
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#06b6d4',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/icon.jfif" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.className} bg-gray-900 text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
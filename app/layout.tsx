import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Desktop IDS - Enterprise Intrusion Detection System',
  description: 'Protect your system with real-time monitoring, SHA-256 integrity checking, smart backups, and comprehensive threat detection. Enterprise-grade security for your desktop.',
  keywords: ['intrusion detection', 'security', 'desktop security', 'file integrity', 'monitoring', 'sha-256'],
  authors: [{ name: 'Desktop IDS Team' }],
  openGraph: {
    title: 'Desktop IDS - Enterprise Intrusion Detection System',
    description: 'Protect your system with real-time monitoring and intelligent threat detection.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Smarter Customer Relationships | Growth CRM',
  description: 'A powerful, intuitive CRM platform that grows with your team.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

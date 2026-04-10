import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Maiz - Discover Restaurants, Order Food, Reserve Tables',
  description: 'Find the best restaurants near you. Order food online or reserve a table.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

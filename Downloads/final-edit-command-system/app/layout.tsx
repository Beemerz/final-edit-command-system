import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Final Edit Command System', description: 'Soft Hands Director Hub' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }

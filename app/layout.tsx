import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vidora — Video & Audio Tools',
  description: 'Simple tools for working with your own video and audio files. Convert, prepare and manage media with Vidora.',
  applicationName: 'Vidora',
  metadataBase: new URL('https://vidora.example'),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

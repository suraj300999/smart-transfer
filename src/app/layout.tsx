import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { StoreProvider } from '@/lib/redux/provider';
import { SessionProvider } from '@/components/session-provider';

export const metadata: Metadata = {
  title: 'VAST by Virtue Analytics',
  description: 'Virtue Analytics Smart Transcripts (VAST) Navigator',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background">
        <StoreProvider>
          <SessionProvider>
            {children}
          </SessionProvider>
        </StoreProvider>
        <Toaster />
      </body>
    </html>
  );
}

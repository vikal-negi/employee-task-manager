import Script from 'next/script';
import './globals.css';
import type { Metadata } from 'next';

import { inter, playfair } from '@/utils/glamourTheme';
import { SidebarProvider } from '@/context/SidebarContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AlertProvider } from '@/context/AlertContext';
import { NotificationProvider } from '@/context/NotificationContext';
import { AuthProvider } from '@/context/AuthContext';
import { TenantProvider } from '@/context/TenantContext';
import InactivityTracker from '@/components/common/InactivityTracker';
import CookieBanner from '@/components/common/CookieBanner';
import { ActivityTracker } from '@/components/PresenceIndicator';
import PageTitleUpdater from '@/components/common/PageTitleUpdater';
import WebSocketErrorHandler from '@/components/common/WebSocketErrorHandler';

export const metadata: Metadata = {
  title: {
    default: 'Converiqo',
    template: '%s - Converiqo'
  },
  description: 'AI-powered business management platform',
  icons: {
    icon: '/images/logo/32x32 Favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Preconnect to external domains for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://ragchatbot-bucket.s3.amazonaws.com" />
        <link rel="preconnect" href="https://cdn.iconscout.com" />

        {/* DNS prefetch for better performance */}
        <link rel="dns-prefetch" href={process.env.NEXT_PUBLIC_API_URL} />

        {/* Preload critical resources */}
        <link rel="preload" href="/images/logo/s_logo.png" as="image" type="image/png" />

        {/* Block __nextjs_original-stack-frames loop - External script for CSP compliance */}
        {process.env.NODE_ENV !== 'production' && (
          <Script
            src="/scripts/stack-frame-blocker.js"
            strategy="beforeInteractive"
          />
        )}

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-S8C9R3HKR9"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-S8C9R3HKR9');
          `}
        </Script>
      </head>
      <body className={`${inter.className} dark:bg-gray-900`}>
        <ThemeProvider>
          <AuthProvider>
            <TenantProvider>
              <ActivityTracker>
                <SidebarProvider>
                  <AlertProvider>
                    <NotificationProvider>
                      <PageTitleUpdater />
                      <InactivityTracker />
                      <WebSocketErrorHandler />
                      {children}
                      <CookieBanner />
                    </NotificationProvider>
                  </AlertProvider>
                </SidebarProvider>
              </ActivityTracker>
            </TenantProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

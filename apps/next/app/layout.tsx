import { Suspense, type ReactNode } from 'react';
import { ProgressProvider } from '@omniwc/progress/next';

export const metadata = {
  title: '@omniwc/progress — Next.js',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '40px auto', padding: '0 16px' }}>
        <Suspense fallback={null}>
          <ProgressProvider color="primary" delay={0}>
            {children}
          </ProgressProvider>
        </Suspense>
      </body>
    </html>
  );
}

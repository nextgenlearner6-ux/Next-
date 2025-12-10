import type {Metadata} from 'next';
import './globals.css';
import {ThemeProvider} from '@/context/theme-provider';
import {Toaster} from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { AppProvider } from '@/context/app-context';
import { MainNav } from '@/components/main-nav';


export const metadata: Metadata = {
  title: 'NextGen Learner',
  description: 'Start your smart learning journey.',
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
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
           <FirebaseClientProvider>
            <AppProvider>
                <div className="flex min-h-screen flex-col">
                  <MainNav />
                  <main className="flex-1 pb-16 md:ml-64 md:pb-0 transition-all duration-300">
                    <div className="relative h-full min-h-[calc(100vh-4rem)] w-full">
                      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
                      <div className="absolute left-0 right-0 top-0 -z-10 h-60 bg-gradient-to-b from-primary/10 to-transparent"></div>
                      {children}
                    </div>
                  </main>
                </div>
            </AppProvider>
          </FirebaseClientProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

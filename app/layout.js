import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Code Arena | Debugging Challenge',
  description: 'A modern platform for college debugging contests.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-surface-50`}>
        <header className="w-full pt-6 px-4 md:px-8">
          <div className="max-w-4xl mx-auto flex flex-row items-center justify-between gap-4">
            {/* Left Corner Logo */}
            <div className="flex-1 flex justify-start">
              <img 
                src="/logo-left.png" 
                alt="Event Logo" 
                className="h-16 sm:h-20 w-auto object-contain drop-shadow-sm"
              />
            </div>

            {/* Center Main Logo */}
            <div className="flex-[2] flex justify-center">
              <img 
                src="/logo.png" 
                alt="Institute Logo" 
                className="h-20 sm:h-28 w-auto object-contain drop-shadow-md"
              />
            </div>

            {/* Right Corner Logo */}
            <div className="flex-1 flex justify-end">
              <img 
                src="/logo-right.png" 
                alt="Partner Logo" 
                className="h-16 sm:h-20 w-auto object-contain drop-shadow-sm"
              />
            </div>
          </div>
        </header>
        <main className="max-w-md mx-auto min-h-[calc(100vh-160px)] flex flex-col p-4 sm:p-6 pb-20 sm:pb-10 relative">
          {children}
        </main>
      </body>
    </html>
  );
}

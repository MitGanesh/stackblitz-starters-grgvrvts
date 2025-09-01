import './globals.css';
import { Inter } from 'next/font/google';
import PokemonFilterProvider from '@/src/Context/PokemonFilterProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Pokémon Explorer',
  description: 'Modern Pokémon discovery experience',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 dark:bg-dark-900`}>
        <PokemonFilterProvider>
          <main className="min-h-screen p-4 md:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">{children}</div>
          </main>
        </PokemonFilterProvider>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ToastProvider from '@/components/ToastProvider';

const outfit = Outfit({
  weight: ['400', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const inter = Inter({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Calculadora Gincana Copa Junina 2026 · CEFLOG',
  description:
    'Calcule pontos, compare custo-benefício e monte seu carrinho ideal para a Gincana Copa Junina 2026 do CEFLOG.',
  openGraph: {
    title: 'Gincana Copa Junina 2026 — CEFLOG',
    description: 'Calculadora de pontos e simulador de compras.',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${inter.variable}`}>
      <body>
        <ToastProvider>
          <Header />
          <main className="max-w-6xl mx-auto px-4 py-8 min-h-[60vh]">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}

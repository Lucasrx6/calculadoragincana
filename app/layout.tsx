import type { Metadata } from 'next';
import { Lilita_One, Nunito } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ToastProvider from '@/components/ToastProvider';

const lilita = Lilita_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-lilita',
  display: 'swap',
});

const nunito = Nunito({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-nunito',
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
    <html lang="pt-BR" className={`${lilita.variable} ${nunito.variable}`}>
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

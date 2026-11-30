import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: 'Mascotte Studio',
  description:
    "Générateur déterministe d'avatars mascotte façon Snoovatar avec moteur SVG pur, API image SVG/PNG et studio de personnalisation.",
  openGraph: {
    title: 'Mascotte Studio',
    description:
      "Générateur déterministe d'avatars mascotte façon Snoovatar avec moteur SVG pur, API image SVG/PNG et studio de personnalisation.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mascotte Studio',
    description:
      "Générateur déterministe d'avatars mascotte façon Snoovatar avec moteur SVG pur, API image SVG/PNG et studio de personnalisation.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#11100E] text-[#FAF5E8]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

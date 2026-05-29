import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: "NK's Modular Kitchen & Interiors | Premium Home Renovation",
  description: "Bespoke modular kitchens, custom wardrobes, and full home luxury interior design by Naveen Kaushik. Transforming spaces with premium craftsmanship.",
  keywords: ["modular kitchen", "interior design", "home renovation", "custom furniture", "NK interiors"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-50 text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
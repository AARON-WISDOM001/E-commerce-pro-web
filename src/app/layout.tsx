import './globals.css';
// app/layout.tsx
import { CartProvider } from "@/app/context/CartContext";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-manrope",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable}`}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}

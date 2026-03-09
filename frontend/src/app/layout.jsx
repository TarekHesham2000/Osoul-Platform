import "./globals.css"; 
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "منصة أصول - Dahab & Omla",
  description: "مراقب أسعار الذهب والعملات",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
    <body className={inter.className} suppressHydrationWarning={true}>
      {children}
    </body>
    </html>
  );
}
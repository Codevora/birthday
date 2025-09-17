import {Inter} from "next/font/google";
import "./globals.css";

const inter = Inter({subsets: ["latin"]});

export const metadata = {
 title: "Selamat Ulang Tahun Bayiku",
 description: "Ucapan spesial buat hari spesial kamu",
};

export default function RootLayout({children}) {
 return (
  <html lang="id">
   <body className={inter.className}>{children}</body>
  </html>
 );
}

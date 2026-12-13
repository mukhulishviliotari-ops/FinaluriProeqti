import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "პროსტა მაღაზია | პატარა ამბები",
    template: "%s | პროსტა მაღაზია",
  },
  description: "სურათები, ფიქრები და პატარა ამბები ყოველდღიურობიდან.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ka" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}

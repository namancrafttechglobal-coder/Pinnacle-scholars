import { Inter, Playfair_Display, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toast"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteName = process.env.NEXT_PUBLIC_SITE_NAME;

export const metadata = {
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: `Explore educational programmes and academic guidance at ${siteName}.`,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen font-sans">
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  );
}

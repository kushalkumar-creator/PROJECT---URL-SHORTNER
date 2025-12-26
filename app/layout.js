// bitlinks/app/layout.js
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Bitlinks - Your trusted Url Shortener",
  description: "Bitlink helps you to shorten your long urls easily",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-purple-50" suppressHydrationWarning>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
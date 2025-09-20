import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tea Time",
  description: "Relax and enjoy chai with Tea Time – Next.js 15 + Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-green-50 text-gray-900">
        <header className="p-6 bg-gradient-to-r from-green-700 to-green-500 text-white flex justify-between items-center shadow-md">
          <h1 className="text-2xl font-bold">☕ Tea Time</h1>
          <nav className="space-x-6 font-medium">
            <a href="/" className="hover:text-yellow-200">Home</a>
            <a href="/about" className="hover:text-yellow-200">About</a>
            <a href="/contact" className="hover:text-yellow-200">Contact</a>
          </nav>
        </header>
        <main className="p-8">{children}</main>
        <footer className="p-4 bg-green-800 text-center text-white mt-8">
          © 2025 Tea Time | Sip the Flavor
        </footer>
      </body>
    </html>
  );
}

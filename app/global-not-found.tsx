import type { Metadata } from "next";
import { Yaldevi } from "next/font/google";
import "./globals.css";

// Shown for any address that doesn't exist, in both languages (the site has two root layouts).
const yaldevi = Yaldevi({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = { title: "Page not found | Zeilanka Tours", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={yaldevi.variable}>
      <body className="grid min-h-svh place-items-center bg-leaf-950 p-6 text-center text-white">
        <main>
          <p className="text-7xl font-semibold text-turmeric">404</p>
          <h1 className="mt-4 text-3xl font-semibold">This page wandered off the trail.</h1>
          <p className="mt-2 text-leaf-100" lang="ru">Страница не найдена.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/" className="btn bg-turmeric text-leaf-950">Back to Zeilanka Tours</a>
            <a href="/ru" lang="ru" className="btn border border-white/40 text-white">На главную</a>
          </div>
        </main>
      </body>
    </html>
  );
}

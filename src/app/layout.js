"use client"; // ✅ ADD THIS

import Link from "next/link";
import "./globals.css";
import { useState, useEffect } from "react"; // ✅ ADD THIS

export default function RootLayout({ children }) {
  const [year, setYear] = useState("");

  // ✅ FIX: Date only runs on CLIENT
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Albums</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <main className="main-content">{children}</main>

        <footer className="footer">
          <p>© {year} Taylor Swift Portfolio | Built with Next.js</p>
        </footer>
      </body>
    </html>
  );
}

// ✅ ADD THIS      
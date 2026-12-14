import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frido Dispatch Pulse",
  description: "Live view of every package against its dispatch cutoff (CPT): pendency, breaches and what to act on next",
};

// Applies the saved theme (Light / Dark) before the first paint, so the page doesn't flash.
// Dark by default (set on <html> below). A saved "light" or "auto" choice overrides it before first paint.
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme"),d=document.documentElement;if(t==="light")d.dataset.theme=t;else if(t==="auto")delete d.dataset.theme}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

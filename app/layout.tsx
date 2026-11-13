import type { Metadata, Viewport } from "next";
import { siteDescription, siteTitle } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: `%s — ${siteTitle}`,
  },
  description: siteDescription,
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-dvh overflow-hidden font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Spotify Clone - Listen on the web",
    template: "%s | Spotify Clone",
  },
  description:
    "A pixel-perfect Spotify web player clone built with Next.js 16, Auth.js, Prisma, and the Deezer API",
  applicationName: "Spotify Clone",
  authors: [
    {
      name: "Thomas Ho",
    },
  ],
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable}`}>
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}

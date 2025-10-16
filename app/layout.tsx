import type { Metadata } from "next";
import { Orbitron } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Vault of Visions",
  description:
    "developed by Youssef Ashraf: https://youssefashrafs-portfolio.netlify.app/ ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={orbitron.className}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

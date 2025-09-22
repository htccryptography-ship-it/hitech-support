import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "HTC Token | Token Teknologi Tinggi",
  description: "Masa depan teknologi terdesentralisasi dengan HTC Token. Bergabung sekarang!",
  openGraph: {
    title: "HTC Token | Token Teknologi Tinggi",
    description: "Masa depan teknologi terdesentralisasi dengan HTC Token.",
    url: "https://hitechcryptography.com",
    siteName: "HTC Token",
    images: [
      {
        url: "/logo.svg",
        width: 800,
        height: 600,
        alt: "HTC Token",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <head />
      <body>{children}</body>
    </html>
  );
}

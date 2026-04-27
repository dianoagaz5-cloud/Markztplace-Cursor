import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "Marketplace",
  description: "Marketplace multi-vendeurs pour le Benin"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

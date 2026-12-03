import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Onehub Global",
  description: "World market onehub global",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

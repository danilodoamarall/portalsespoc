import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Serviços | SESI Pernambuco",
  description:
    "Encontre serviços de educação, saúde e segurança no trabalho em Pernambuco.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

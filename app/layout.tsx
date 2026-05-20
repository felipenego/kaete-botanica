import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaeté Botânica",
  description:
    "Produtos naturais para autocuidado e bem-estar.",

  keywords: [
    "produtos naturais",
    "autocuidado",
    "bem-estar",
    "plantas medicinais",
    "cuidados com a pele",
    "produtos orgânicos",
    "saúde natural",
  ],

  openGraph: {
    title: "Kaeté Botânica",
    description:
      "Produtos naturais para autocuidado e bem-estar.",
    url: "https://kaete-botanica.vercel.app",
    siteName: "Kaeté Botânica",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
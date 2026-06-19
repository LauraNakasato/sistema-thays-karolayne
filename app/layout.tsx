import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dra. Thays Karolayne | Psicóloga Clínica",
  description: "Atendimento psicológico on-line e presencial em Condado - PE. Terapia focada em autoconhecimento, Neuropsicologia e TEA. Agende sua consulta (CRP 02/32365).",
  keywords: ["Psicóloga", "Psicologia Clínica", "Terapia On-line", "Psicóloga Condado PE", "Neuropsicologia", "Terapia ABA", "Saúde Mental"],
  authors: [{ name: "Dra. Thays Karolayne" }],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: "Dra. Thays Karolayne | Psicóloga Clínica",
    description: "Um espaço de acolhimento, ética e ciência dedicado a transformar trajetórias e promover saúde mental de forma integral.",
    url: 'https://seusiteaqui.com.br', // Lembre-se de colocar o domínio oficial aqui depois
    siteName: 'Dra. Thays Karolayne',
    images: [
      {
        url: '/sobre.png', // Aparece ao compartilhar o link no WhatsApp
        width: 800,
        height: 600,
        alt: 'Dra. Thays Karolayne - Psicóloga',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {/* O pt-20 evita que o conteúdo fique escondido atrás do Header fixo */}
        <main className="flex-1 pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}
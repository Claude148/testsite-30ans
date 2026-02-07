import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Nos 30 ans | Weekend Celebration",
    description: "Join us for a weekend of sun, sea, and celebration at Cap Ferret. July 12-14, 2024.",
    openGraph: {
        title: "Nos 30 ans | Weekend Celebration",
        description: "Join us for a weekend of sun, sea, and celebration at Cap Ferret.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr" className={`${playfair.variable} ${inter.variable}`}>
            <body>{children}</body>
        </html>
    );
}

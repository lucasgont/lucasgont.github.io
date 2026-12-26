import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
})

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
})

export const metadata: Metadata = {
    title: "Lucas Gontijo",
    description:
        "Fullstack developer specialized in turning complex requirements and business needs into practical, production-ready solutions. Building with curiosity and delivering with intention.",
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" data-theme="dark" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
            <head>
                <script
                    dangerouslySetInnerHTML={ {
                        __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
                    } }
                />
            </head>
            <body className="min-h-screen antialiased overflow-x-hidden">{children}</body>
        </html>
    )
}

import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: [ "latin" ],
})

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: [ "latin" ],
})

export const metadata: Metadata = {
    title: "Lucas Gontijo",
    description:
        "Curious, out-of-the-box full-stack developer who turns user and business needs into working products, from first idea to production. I focus on automating and optimising systems so people can achieve more with less effort.",
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" className={ `${ geistSans.variable } ${ geistMono.variable }` }>
            <body className="min-h-screen overflow-x-hidden bg-app antialiased">{ children }</body>
        </html>
    )
}

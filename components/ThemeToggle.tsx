"use client"

import { useEffect, useState } from "react"

type Theme = "light" | "dark"

export default function ThemeToggle() {
    const [ theme, setTheme ] = useState<Theme>("dark")

    useEffect(() => {
        setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark")
    }, [])

    const toggle = () => {
        const next: Theme = theme === "dark" ? "light" : "dark"
        setTheme(next)
        document.documentElement.dataset.theme = next
        try { localStorage.setItem("theme", next) } catch { }
    }

    return (
        <button
            type="button"
            onClick={ toggle }
            aria-label={ `Switch to ${theme === "dark" ? "light" : "dark"} mode` }
            className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-soft transition-colors hover:text-ink"
        >
            { theme === "dark" ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
            ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
            ) }
        </button>
    )
}

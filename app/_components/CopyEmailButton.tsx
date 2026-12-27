"use client"

import { useEffect, useRef, useState } from "react"

interface CopyEmailButtonProps {
    email: string
    href: string
}

export default function CopyEmailButton({ email, href }: CopyEmailButtonProps) {
    const [ copied, setCopied ] = useState(false)
    const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)

    useEffect(() => () => clearTimeout(timeout.current), [])

    const handleClick = async () => {
        try {
            await navigator.clipboard.writeText(email)
        } catch {
            window.location.href = href
            return
        }
        setCopied(true)
        clearTimeout(timeout.current)
        timeout.current = setTimeout(() => setCopied(false), 2000)
    }

    const layer = "col-start-1 row-start-1 flex items-center justify-center gap-1.5 transition-all duration-300 ease-out motion-reduce:transition-none"
    const hidden = "pointer-events-none translate-y-2 opacity-0"
    const shown = "translate-y-0 opacity-100 px-2"

    return (
        <button
            type="button"
            onClick={ handleClick }
            aria-live="polite"
            className={ `group inline-grid cursor-pointer overflow-hidden rounded-full px-1 py-1.5 font-medium text-white transition-all duration-300 ease-out hover:bg-accent hover:px-2 active:scale-95 motion-reduce:transition-none ${ copied ? "scale-105 bg-accent" : "bg-ink" }` }
        >
            <span className={ `${ layer } ${ copied ? "-translate-y-2 opacity-0" : `${ shown } group-hover:-translate-y-2 group-hover:opacity-0` }` }>
                Get in touch
            </span>
            <span className={ `${ layer } ${ copied ? "-translate-y-2 opacity-0" : `${ hidden } group-hover:translate-y-0 group-hover:opacity-100` }` }>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={ 2.5 }
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-3.5"
                >
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15V6a2 2 0 0 1 2-2h9" />
                </svg>
                Copy email
            </span>
            <span className={ `${ layer } ${ copied ? shown : hidden }` }>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={ 3 }
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className={ `size-3.5 transition-transform duration-500 ease-out motion-reduce:transition-none ${ copied ? "scale-100" : "scale-0" }` }
                >
                    <path
                        d="M5 12.5l4.5 4.5L19 7.5"
                        pathLength={ 1 }
                        strokeDasharray={ 1 }
                        strokeDashoffset={ copied ? 0 : 1 }
                        className="transition-[stroke-dashoffset] delay-100 duration-500 ease-out motion-reduce:transition-none"
                    />
                </svg>
                Email copied
            </span>
        </button>
    )
}

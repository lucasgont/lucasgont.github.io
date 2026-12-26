"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import type { Project } from "@/data/projects"

interface ProjectCardProps {
    project: Project
    // Which side the info window opens on (desktop only)
    side: "left" | "right"
    height: number
    offset: number
}

export default function ProjectCard({ project, side, height, offset }: ProjectCardProps) {
    const [ open, setOpen ] = useState(false)
    const fromX = side === "right" ? -16 : 16

    return (
        <div
            className="relative min-w-0 flex-1 lg:mt-(--offset)"
            style={ { "--offset": `${offset}px` } as React.CSSProperties }
            onMouseEnter={ () => setOpen(true) }
            onMouseLeave={ () => setOpen(false) }
            onFocus={ () => setOpen(true) }
            onBlur={ () => setOpen(false) }
        >
            <button
                type="button"
                aria-expanded={ open }
                aria-label={ project.name }
                onClick={ () => setOpen((o) => !o) }
                className="group relative block w-full overflow-hidden rounded-3xl transition-transform duration-300 ease-out hover:z-20 hover:scale-105 hover:shadow-xl hover:shadow-black/20 focus-visible:scale-105"
                style={ { height } }
            >
                {/* eslint-disable-next-line @next/next/no-img-element */ }
                <img src={ project.image } alt={ project.name } className="h-full w-full object-cover" />
            </button>

            <AnimatePresence>
                { open && (
                    <motion.aside
                        initial={ { opacity: 0, x: fromX } }
                        animate={ { opacity: 1, x: 0 } }
                        exit={ { opacity: 0, x: fromX } }
                        transition={ { duration: 0.2, ease: "easeOut" } }
                        className={
                            "z-30 mt-3 w-full lg:absolute lg:top-1/2 lg:mt-0 lg:w-[42rem] lg:-translate-y-1/2 " +
                            (side === "right" ? "lg:left-full lg:pl-6" : "lg:right-full lg:pr-6")
                        }
                    >
                        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl shadow-black/25">
                            <button
                                type="button"
                                onClick={ () => setOpen(false) }
                                aria-label="Close"
                                className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-surface/80 text-ink backdrop-blur transition-colors hover:bg-surface"
                            >
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                                    <path d="M2 2l8 8M10 2l-8 8" />
                                </svg>
                            </button>

                            {/* eslint-disable-next-line @next/next/no-img-element */ }
                            <img src={ project.image } alt="" className="h-36 w-full object-cover object-top" />

                            <div className="p-6">
                                <h4 className="text-xl font-semibold tracking-tight text-ink">{ project.name }</h4>
                                <p className="mt-0.5 text-sm text-soft/80">{ project.kind }</p>
                                <p className="mt-2 font-mono text-[11px] tracking-wider text-soft">
                                    { project.role }{ project.year && ` · ${project.year}` }
                                </p>

                                <ul className="mt-4 flex flex-wrap gap-1.5">
                                    { project.tech.map((t) => (
                                        <li key={ t } className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10px] text-soft">
                                            { t }
                                        </li>
                                    )) }
                                </ul>

                                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[13px] leading-relaxed text-soft/90">
                                    { project.highlights.map((h) => (
                                        <li key={ h } className="flex gap-2.5">
                                            <span aria-hidden className="text-soft/40">•</span>
                                            <span>{ h }</span>
                                        </li>
                                    )) }
                                </ul>

                                { project.liveUrl && (
                                    <a
                                        href={ project.liveUrl }
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-5 inline-block font-mono text-[11px] tracking-widest text-ink underline-offset-4 hover:underline"
                                    >
                                        VISIT SITE →
                                    </a>
                                ) }
                            </div>
                        </div>
                    </motion.aside>
                ) }
            </AnimatePresence>
        </div>
    )
}

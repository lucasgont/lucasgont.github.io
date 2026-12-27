"use client"

import { useState } from "react"
import { projects, type Project } from "@/app/_data/projects"
import ImageCarousel from "@/app/_components/ImageCarousel"

function Tech({ items }: { items: string[] }) {
    return (
        <ul className="flex flex-wrap gap-1.5">
            { items.map((t) => (
                <li key={ t } className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs text-soft">
                    { t }
                </li>
            )) }
        </ul>
    )
}

function Meta({ project }: { project: Project }) {
    return (
        <p className="text-sm text-muted">
            { project.role }
            <br />
            { project.year && project.year }
        </p>
    )
}

function Highlights({ items }: { items: string[] }) {
    return (
        <ul className="space-y-2 text-sm leading-relaxed">
            { items.map((h) => (
                <li key={ h } className="flex gap-2.5">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                    <span>{ h }</span>
                </li>
            )) }
        </ul>
    )
}

function VisitLink({ project }: { project: Project }) {
    if (!project.liveUrl) return null
    return (
        <a
            href={ project.liveUrl }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
            Visit site <span aria-hidden>→</span>
        </a>
    )
}

function ProjectLinks({ project }: { project: Project }) {
    if (!project.links?.length) return null
    return (
        <div className="flex flex-wrap gap-2">
            { project.links.map((l) => (
                <a
                    key={ l.url }
                    href={ l.url }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3 py-1 text-sm font-medium text-accent hover:underline"
                >
                    { l.label } <span aria-hidden>→</span>
                </a>
            )) }
        </div>
    )
}

function FeaturedCard({ project }: { project: Project }) {
    const [ hovered, setHovered ] = useState(false)
    return (
        <article
            onMouseEnter={ () => setHovered(true) }
            onMouseLeave={ () => setHovered(false) }
            className={ `relative flex flex-col rounded-2xl border border-line` }
        >
            { project.images && project.logo ? (
                <ImageCarousel images={ project.images } logo={ project.logo } alt={ project.name } background={ project.background } hovered={ hovered } />
            ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={ project.image } alt={ project.name } className="aspect-16/10 w-full rounded-t-2xl border-b border-line object-cover object-top" />
            ) }
            <div className="flex flex-1 flex-col gap-4 p-6">
                <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink">{ project.name }</h3>
                    <p className="mt-0.5 text-sm">{ project.kind }</p>
                    <Meta project={ project } />
                </div>
                <Tech items={ project.tech } />
                <Highlights items={ project.highlights } />
                <div className="mt-auto pt-2">
                    <VisitLink project={ project } />
                </div>
            </div>
        </article>
    )
}

function ProjectRow({ project }: { project: Project }) {
    return (
        <article className="grid gap-4 px-4 py-8 md:grid-cols-[14rem_1fr] md:gap-10 md:px-0">
            <div className="flex items-center gap-4 md:flex-col md:items-center md:gap-3 text-left md:text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */ }
                <img src={ project.image } alt="" className="h-12 w-12 shrink-0 rounded-xl border border-line object-cover md:h-14 md:w-14" />
                <div>
                    <h3 className="text-base font-semibold tracking-tight text-ink">{ project.name }</h3>
                    <p className="text-sm">{ project.kind }</p>
                    <Meta project={ project } />
                </div>
            </div>
            <div className="flex flex-col gap-4 justify-center">
                <Highlights items={ project.highlights } />
                <Tech items={ project.tech } />
                <VisitLink project={ project } />
                <ProjectLinks project={ project } />
            </div>
        </article>
    )
}

export default function Projects() {
    const featured = projects.filter((p) => p.liveUrl)
    const others = projects.filter((p) => !p.liveUrl)

    return (
        <section id="work" className="scroll-mt-20 border-t border-line py-16 sm:py-20">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">My Work</h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
                { featured.map((p) => <FeaturedCard key={ p.id } project={ p } />) }
            </div>

            <div className="mt-12 divide-y divide-line border-t border-line">
                { others.map((p) => <ProjectRow key={ p.id } project={ p } />) }
            </div>
        </section>
    )
}

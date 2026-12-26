import { contactLinks } from "@/data/contact"
import { profile } from "@/data/profile"
import ThemeToggle from "@/components/ThemeToggle"

export default function PageHeader() {
    return (
        <header className="px-6 pt-8 sm:px-12 sm:pt-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <h1 className="text-4xl font-bold tracking-tighter text-ink md:text-5xl">
                    { profile.name }
                </h1>

                <nav className="flex items-center gap-8 pt-1 font-mono text-[11px] tracking-[0.2em] uppercase">
                    { contactLinks.map((link) => (
                        <a
                            key={ link.label }
                            href={ link.href }
                            target="_blank"
                            rel="noopener noreferrer"
                            title={ link.handle }
                            className="text-soft underline-offset-8 transition-colors hover:text-ink hover:underline"
                        >
                            { link.label }
                        </a>
                    )) }
                    <ThemeToggle />
                </nav>
            </div>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-soft/70">
                { profile.description }
            </p>
        </header>
    )
}

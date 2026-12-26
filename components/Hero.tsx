import { contactIcons } from "@/lib/contact"
import { contactLinks } from "@/data/contact"

export default function Hero() {
    return (
        <section
            className="relative min-h-screen flex flex-col items-center justify-center px-6"
        >
            <div className="relative z-10 max-w-3xl w-full">

                {/* Phase 2: Main title (tablet and up) */ }
                <div
                    className="hidden sm:block mb-12"
                >
                    {/* Main name */ }
                    <div className="relative mb-3">
                        <h1 className="text-7xl md:text-8xl font-bold tracking-tighter text-nx-text">
                            LUCAS GONTIJO
                        </h1>
                    </div>

                    {/* Subtitle with animated line */ }
                    <div
                        className="flex items-center"
                    >
                        <span className="font-mono text-base tracking-[0.2em] text-nx-text-secondary whitespace-nowrap mx-4"
                        >

                        </span>
                    </div>

                    {/* Tagline */ }
                    <p
                        className="mt-4 font-mono text-xs text-nx-text-secondary/60"
                    >
                        Curious, out-of-the-box full-stack developer who turns user and business needs into working products, from first idea to production.
                        I focus on automating and optimising systems so people can achieve more with less effort. Based in Seville, Spain. Volunteered with
                        the Catholic Scouts. I speak English, Spanish and Portuguese.
                    </p>

                    {/* Contact Links */ }
                    <div className="sm:space-y-3 space-y-2 mt-4">
                        { contactLinks.map((link) => {
                            const IconComponent = contactIcons[ link.label ]
                            return (
                                <a
                                    key={ link.label }
                                    href={ link.href }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 py-2 px-3 rounded-lg border border-nx-border/60 w-100"
                                >
                                    <div className="p-1.5 sm:p-2 rounded-lg shrink-0">
                                        <div className="text-nx-cyan text-sm sm:text-base">
                                            { IconComponent && <IconComponent /> }
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:justify-between gap-2 sm:gap-4">
                                        <span className="font-mono text-[12px] sm:text-[12px] font-semibold text-nx-text-secondary group-hover:text-nx-cyan transition-colors duration-300 tracking-wider block truncate">
                                            { link.label }
                                        </span>
                                        <span className="font-mono text-[10px] sm:text-[12px] text-nx-text-secondary/70 group-hover:text-nx-cyan/70 transition-colors duration-300 block truncate">
                                            { link.handle }
                                        </span>
                                    </div>
                                </a>
                            )
                        }) }
                    </div>
                </div>
            </div>
        </section >
    )
}

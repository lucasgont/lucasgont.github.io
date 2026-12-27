import { contactLinks } from "@/app/_data/contact"
import { profile } from "@/app/_data/profile"

export default function Intro() {
    const linkedin = contactLinks.find((l) => l.label === "linkedin")

    return (
        <section id="top" className="grid items-center gap-10 py-16 sm:py-12 md:grid-cols-[1fr_auto] md:gap-16">
            <div>
                <p className="text-sm font-medium text-accent">Full-stack developer · Seville, Spain</p>
                <h1 className="mt-4 text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
                    { profile.name }
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
                    { profile.description }
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-medium md:justify-start">
                    <a
                        href="/GontijoLucas_CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-ink px-5 py-2.5 text-white transition-colors hover:bg-accent"
                    >
                        Download CV
                    </a>
                    { linkedin && (
                        <a
                            href={ linkedin.href }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-line px-5 py-2.5 text-ink transition-colors hover:border-ink"
                        >
                            LinkedIn
                        </a>
                    ) }
                </div>
            </div>

            <img
                src="/images/lucas.jpg"
                alt={ profile.name }
                className="mx-auto h-96 w-56 rounded-2xl border border-line object-cover object-center sm:h-4/5 sm:w-64"
            />
        </section>
    )
}

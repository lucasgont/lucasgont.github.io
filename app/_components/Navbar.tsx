import CopyEmailButton from "@/app/_components/CopyEmailButton"
import { contactLinks } from "@/app/_data/contact"
import { profile } from "@/app/_data/profile"

const anchors = [
    { label: "Work", href: "#work" },
    { label: "Opportunity", href: "#opportunity" },
    { label: "Expertise", href: "#expertise" },
]

export default function Navbar() {
    const email = contactLinks.find((l) => l.label === "email")

    return (
        <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
                <a href="#top" className="text-sm font-semibold tracking-tight text-ink">
                    { profile.name }
                </a>

                <nav className="flex items-center gap-6 text-sm">
                    { anchors.map((a) => (
                        <a key={ a.href } href={ a.href } className="hidden text-soft transition-colors hover:text-ink sm:inline">
                            { a.label }
                        </a>
                    )) }
                    { email && (
                        <CopyEmailButton email={ email.handle } href={ email.href } />
                    ) }
                </nav>
            </div>
        </header>
    )
}

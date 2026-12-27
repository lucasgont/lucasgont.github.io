import { contactLinks } from "@/app/_data/contact"
import { profile } from "@/app/_data/profile"

export default function Footer() {
    return (
        <footer id="contact" className="border-t border-line bg-surface">
            <div className="mx-auto flex max-w-5xl flex-col-reverse gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm">
                    © { new Date().getFullYear() } { profile.name }
                </p>
                <ul className="flex flex-wrap justify-end gap-x-6 gap-y-2 text-sm mb-8 sm:mb-0 sm:justify-start">
                    { contactLinks.map((link) => (
                        <li key={ link.label }>
                            <a
                                href={ link.href }
                                target={ link.label === "email" ? undefined : "_blank" }
                                rel="noopener noreferrer"
                                className="text-ink transition-colors hover:text-accent"
                            >
                                { link.handle }
                            </a>
                        </li>
                    )) }
                </ul>
            </div>
        </footer>
    )
}

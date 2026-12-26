export type ContactType = "github" | "linkedin" | "email"

export interface ContactLink {
    label: ContactType
    handle: string
    href: string
}

export const contactLinks: ContactLink[] = [
    {
        label: "email",
        handle: "gontijoguimaraeslucas@gmail.com",
        href: "mailto:gontijoguimaraeslucas@gmail.com",
    },
    {
        label: "linkedin",
        handle: "linkedin.com/in/lucasgont",
        href: "https://www.linkedin.com/in/lucasgont/",
    },
]

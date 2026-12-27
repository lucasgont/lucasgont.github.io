export interface Project {
    id: string
    name: string
    kind: string
    role: string
    year: string
    tech: string[]
    highlights: string[]
    image: string
    images?: string[]
    logo?: string
    background?: string
    liveUrl?: string
    links?: { label: string; url: string }[]
}

export const projects: Project[] = [
    {
        id: "filmer",
        name: "Filmer",
        kind: "UGC creator marketplace",
        role: "Full-Stack Developer",
        year: "2026",
        tech: [ "React", "TypeScript", "Express.js", "PostgreSQL", "Gemini API" ],
        highlights: [
            "Built an AI-powered creator search that surfaces the best matches.",
            "Developed an end-to-end influencer user system, Stripe subscriptions, a metrics paywall, real-time chat and file management (Socket.io), and Instagram/TikTok integrations.",
            "Led technical coordination: code reviews, feature planning, task definition and onboarding docs (YouTrack).",
            "Improved performance, security and SEO, and supported deployments on Render and Google Cloud.",
        ],
        image: "/images/work/filmer/filmer.gif",
        images: [ "/images/work/filmer/filmer.gif" ],
        logo: "/images/logos/filmer.svg",
        liveUrl: "https://www.filmer.es/",
    },
    {
        id: "vivage",
        name: "Vivage Clinique",
        kind: "Medical & aesthetic clinic",
        role: "Full-Stack Developer",
        year: "2026",
        tech: [ "Next.js", "React", "TypeScript", "PostgreSQL" ],
        highlights: [
            "Led the full lifecycle of a bilingual (PT/EN), 30+ page web platform, from requirements and prototyping to production.",
            "Built a dynamic treatment catalog with SEO-focused routing, and managed cloud infrastructure and costs.",
        ],
        image: "/images/work/vivage/1.png",
        images: [ 1, 2, 3, 4, 5 ].map((n) => `/images/work/vivage/${ n }.png`),
        logo: "/images/logos/vivage.png",
        background: "#EFE8E2",
        liveUrl: "https://vivage.pt/en",
    },
    {
        id: "stuveo",
        name: "Stuveo",
        kind: "Study guidance platform",
        role: "Product Engineering Challenge",
        year: "2026",
        tech: [ "Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Claude API" ],
        highlights: [
            "Designed and prototyped a gamification system rewarding user engagement and progress toward the platform's core goal.",
        ],
        image: "/images/placeholders/stuveo.svg",
    },
    {
        id: "beehackers",
        name: "Beehackers",
        kind: "Cybersecurity",
        role: "Web Development",
        year: "2025",
        tech: [ "Linux", "VirtualBox", "VMware" ],
        highlights: [
            "Hands-on training in vulnerability assessment, Linux virtualized environments and secure web development, with AI-assisted security workflows.",
        ],
        image: "/images/placeholders/beehackers.svg",
    },
    {
        id: "incident-logging",
        name: "Incident Logging Automation",
        kind: "Internal automation",
        role: "Automation Engineer",
        year: "2024",
        tech: [ "Outlook", "Excel", "Power Automate", "Office Scripts" ],
        highlights: [
            "Automated the capture of alert emails from Outlook into Excel, with one time-sorted worksheet per day.",
        ],
        image: "/images/placeholders/incident-logging.svg",
    },
    {
        id: "ellector",
        name: "ElLector.es",
        kind: "Automated news platform",
        role: "Founder & Full-Stack Developer",
        year: "2023",
        tech: [ "Next.js", "TypeScript", "Firebase", "Stripe", "OpenAI API" ],
        highlights: [
            "Built a subscription news platform that scrapes Spanish newspapers, deduplicates stories and generates ~200 neutral summaries with images daily.",
        ],
        image: "/images/placeholders/ellector.svg",
    },
    {
        id: "earlier-work",
        name: "Earlier work",
        kind: "Web development & digital marketing",
        role: "Web Developer & Digital Marketing",
        year: "2022",
        tech: [ "Next.js", "TypeScript", "SASS" ],
        highlights: [
            "Photography landing page: Next.js site with WhatsApp booking flow, plus Instagram and Meta Ads campaigns.",
            "Doctor profile website: Bilingual (PT/EN) site built with TypeScript and SASS.",
        ],
        image: "/images/placeholders/earlier-work.svg",
        links: [
            { label: "Photography site", url: "https://photographer-landing-page-beryl.vercel.app/" },
            { label: "Doctor profile site", url: "https://healthcare-professional-cv-page.vercel.app/" },
        ],
    },
]

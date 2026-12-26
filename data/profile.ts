export const profile = {
    name: "LUCAS GONTIJO",
    description:
        "Curious, out-of-the-box full-stack developer who turns user and business needs into working products, from first idea to production. I focus on automating and optimising systems so people can achieve more with less effort. Based in Seville, Spain. Volunteered with the Catholic Scouts. I speak English, Spanish and Portuguese.",
}

export const phrases = {
    conditions: "A few things that make working together smooth.",
    roles: "Where I add the most value.",
    expertise: "The tools I reach for.",
}

export const expertise: { area: string; items: string }[] = [
    { area: "Frontend", items: "TypeScript, React, Next.js, Tailwind CSS, Figma" },
    { area: "Backend & Data", items: "Node.js, Express, REST APIs, WebSockets, PostgreSQL, Prisma" },
    { area: "Cloud & DevOps", items: "Google Cloud, Azure, Docker, Linux, GitHub Actions (CI/CD)" },
    { area: "AI & Integrations", items: "OpenAI, Gemini, Claude, Stripe, Claude Code, GitHub Copilot" },
]

export const conditions: string[] = [
    "Interviews are held remotely only, via Microsoft Teams or Google Meet.",
    "I don't do technical interviews or take-home assignments. My work speaks for itself: review what I've delivered, and I'm always up for a real challenge.",
    "Remote during the first months; on-site only if the position is in Seville.",
    "If you don't see me as a fit, let's not waste each other's time.",
]

export const roles: { role: string; sentence: string }[] = [
    {
        role: "Product Engineer",
        sentence: "I start from the user's problem and ship the simplest solution that solves it.",
    },
    {
        role: "Full-Stack / Software Engineer",
        sentence: "I build features end to end, from interface to database and deployment.",
    },
    {
        role: "Automation / IT Ops",
        sentence: "I find repetitive work and replace it with reliable automation.",
    },
    {
        role: "DevOps",
        sentence: "I focus on simple, reliable and cost-efficient deployments.",
    },
]

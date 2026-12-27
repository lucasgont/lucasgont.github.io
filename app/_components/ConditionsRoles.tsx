import { conditions, expertise, phrases, roles } from "@/app/_data/profile"

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
    return (
        <section id={ id } className="grid scroll-mt-20 gap-6 border-t border-line py-16 md:grid-cols-[14rem_1fr] md:gap-10">
            <h2 className="text-lg font-semibold leading-snug tracking-tight text-ink md:pr-4">{ title }</h2>
            <div>{ children }</div>
        </section>
    )
}

export default function ConditionsRoles() {
    return (
        <>
            <Section id="opportunity" title={ phrases.roles }>
                <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                    { roles.map(({ role, sentence }) => (
                        <div key={ role }>
                            <dt className="font-medium text-ink">{ role }</dt>
                            <dd className="mt-1 text-sm leading-relaxed">{ sentence }</dd>
                        </div>
                    )) }
                </dl>
            </Section>

            <Section id="expertise" title={ phrases.expertise }>
                <dl className="divide-y divide-line border-y border-line">
                    { expertise.map(({ area, items }) => (
                        <div key={ area } className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                            <dt className="font-medium text-ink">{ area }</dt>
                            <dd className="text-sm leading-relaxed">{ items }</dd>
                        </div>
                    )) }
                </dl>
            </Section>

            <Section id="working-together" title={ phrases.conditions }>
                <ul className="space-y-3 text-sm leading-relaxed">
                    { conditions.map((item) => (
                        <li key={ item } className="flex gap-3">
                            <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                            <span>{ item }</span>
                        </li>
                    )) }
                </ul>
            </Section>
        </>
    )
}

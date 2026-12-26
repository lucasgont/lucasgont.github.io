import { conditions, expertise, phrases, roles } from "@/data/profile"

function Heading({ children }: { children: React.ReactNode }) {
    return <h2 className="text-sm font-medium text-ink">{ children }</h2>
}

export default function ConditionsRoles() {
    return (
        <section className="grid gap-6 px-6 py-6 sm:px-12 lg:grid-cols-3 lg:gap-12">
            <div>
                <Heading>{ phrases.conditions }</Heading>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-soft/80">
                    { conditions.map((item) => (
                        <li key={ item } className="flex gap-2.5">
                            <span aria-hidden className="text-soft/40">•</span>
                            <span>{ item }</span>
                        </li>
                    )) }
                </ul>
            </div>

            <div>
                <Heading>{ phrases.roles }</Heading>
                <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                    { roles.map(({ role, sentence }) => (
                        <div key={ role }>
                            <dt className="inline font-medium text-ink">{ role } </dt>
                            <dd className="inline text-soft/80">— { sentence }</dd>
                        </div>
                    )) }
                </dl>
            </div>

            <div>
                <Heading>{ phrases.expertise }</Heading>
                <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                    { expertise.map(({ area, items }) => (
                        <div key={ area }>
                            <dt className="inline font-medium text-ink">{ area }: </dt>
                            <dd className="inline text-soft/80">{ items }</dd>
                        </div>
                    )) }
                </dl>
            </div>
        </section>
    )
}

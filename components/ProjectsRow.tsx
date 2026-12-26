import { projects } from "@/data/projects"
import ProjectCard from "@/components/ProjectCard"

const SLOTS = 6
// Heights and top offsets (px) keep the staggered layout from the design sketch
const heights = [ 190, 194, 202, 208, 208, 194 ]
const offsets = [ 56, 62, 24, 58, 0, 40 ]

export default function ProjectsRow() {
    return (
        <section className="flex flex-1 items-center px-6 sm:px-12">
            <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-start lg:gap-5">
                { projects.slice(0, SLOTS).map((project, i) => (
                    <ProjectCard
                        key={ project.id }
                        project={ project }
                        side={ i < SLOTS / 2 ? "right" : "left" }
                        height={ heights[ i ] }
                        offset={ offsets[ i ] }
                    />
                )) }
            </div>
        </section>
    )
}

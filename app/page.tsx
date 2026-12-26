import PageHeader from "@/components/PageHeader"
import ProjectsRow from "@/components/ProjectsRow"
import ConditionsRoles from "@/components/ConditionsRoles"

export default function Home() {
    return (
        <main className="relative z-10 mx-auto flex min-h-screen max-w-[1600px] flex-col lg:h-screen">
            <PageHeader />
            <ProjectsRow />
            <ConditionsRoles />
        </main>
    )
}

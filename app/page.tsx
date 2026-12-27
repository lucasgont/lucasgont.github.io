import Navbar from "@/app/_components/Navbar"
import Intro from "@/app/_components/Intro"
import Projects from "@/app/_components/Projects"
import ConditionsRoles from "@/app/_components/ConditionsRoles"
import Footer from "@/app/_components/Footer"

export default function Home() {
    return (
        <>
            <Navbar />
            <main className="mx-auto max-w-5xl px-6">
                <Intro />
                <Projects />
                <ConditionsRoles />
            </main>
            <Footer />
        </>
    )
}

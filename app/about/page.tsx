import { AboutHeader } from "@/components/about/about-header"
import { AboutBio } from "@/components/about/about-bio"
import { AboutSkills } from "@/components/about/about-skills"

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 bg-[#f0f0f0] min-h-screen text-black">
      <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">

        {/* Sidebar Header with 'Floating' Card Effect */}
        <div className="lg:w-80 lg:shrink-0">
          <div className="border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all">
            <AboutHeader />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 space-y-12">
          <section className="border-4 border-black bg-yellow-300 p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <AboutBio />
          </section>

          <section className="border-4 border-black bg-white p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h2 className="text-3xl font-black uppercase mb-6 italic underline decoration-4">My Skills</h2>
            <AboutSkills />
          </section>
        </div>

      </div>
    </div>
  )
}

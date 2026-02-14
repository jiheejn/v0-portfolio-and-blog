import { AboutHeader } from "@/components/about/about-header"
import { AboutBio } from "@/components/about/about-bio"
import { AboutSkills } from "@/components/about/about-skills"

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
        <div className="lg:w-72 lg:shrink-0">
          <AboutHeader />
        </div>
        <div className="flex-1">
          <AboutBio />
          <div className="mt-12">
            <AboutSkills />
          </div>
        </div>
      </div>
    </div>
  )
}

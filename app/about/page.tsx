import { AboutHeader } from "@/components/about/about-header"
import { AboutBio } from "@/components/about/about-bio"
import { AboutSkills } from "@/components/about/about-skills"

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
      <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:shrink-0">
          <AboutHeader />
        </div>
        <div className="flex-1">
          <AboutBio />
          <div className="mt-16 lg:mt-20">
            <AboutSkills />
          </div>
        </div>
      </div>
    </div>
  )
}

import { AboutHeader } from "@/components/about/about-header"
import { AboutBio } from "@/components/about/about-bio"
import { AboutSkills } from "@/components/about/about-skills"

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
        <div className="shrink-0">
          <AboutHeader />
        </div>
        <div className="flex-1">
          <AboutBio />
        </div>
      </div>
      <div className="mt-12">
        <AboutSkills />
      </div>
    </div>
  )
}

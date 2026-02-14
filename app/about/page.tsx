import { AboutHeader } from "@/components/about/about-header"
import { AboutBio } from "@/components/about/about-bio"
import { AboutSkills } from "@/components/about/about-skills"

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      <div className="flex flex-col items-center">
        <AboutHeader />
      </div>
      <div className="mt-16 lg:mt-20">
        <AboutBio />
      </div>
      <div className="mt-16 lg:mt-20">
        <AboutSkills />
      </div>
    </div>
  )
}

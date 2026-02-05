import { PortfolioHeader } from "@/components/portfolio/portfolio-header"
import { ProjectGrid } from "@/components/portfolio/project-grid"

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <PortfolioHeader />
      <div className="mt-12">
        <ProjectGrid />
      </div>
    </div>
  )
}

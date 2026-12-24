import type { Metadata } from "next"
import { PortfolioFrame } from "@/components/portfolio/frame"
import { Portfolio } from "@/components/portfolio/showcase"

export const metadata: Metadata = {
  title: "Jihee Jeon | Product Design",
  description: "전지희의 프로덕트 디자인 포트폴리오. 무릉도원, Hatch, 그리고 세 편의 게임을 소개합니다.",
}

export default function PortfolioPage() {
  return <PortfolioFrame active="work"><Portfolio /></PortfolioFrame>
}

import type { Metadata } from "next"
import { BlogFeed } from "@/components/blog/blog-feed"
import { PortfolioFrame } from "@/components/portfolio/frame"

export const metadata: Metadata = {
  title: "Blog | Jihee Jeon",
  description: "Game and web development student, sharing what I learn and think as I grow.",
}

export default function BlogPage() {
  return (
    <PortfolioFrame active="blog">
      <BlogFeed />
    </PortfolioFrame>
  )
}

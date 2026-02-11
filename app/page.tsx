"use client"

import { useState } from "react"
import { BlogHeader } from "@/components/blog/blog-header"
import { BlogFeed } from "@/components/blog/blog-feed"
import { BlogSidebar } from "@/components/blog/blog-sidebar"

export default function BlogPage() {
  const [activeTag, setActiveTag] = useState<string | null>(null)

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <BlogHeader />
      <div className="mt-12 flex flex-col gap-12 lg:flex-row lg:gap-16">
        <div className="flex-[7]">
          <BlogFeed activeTag={activeTag} />
        </div>
        <aside className="lg:flex-[3] lg:block hidden">
          <BlogSidebar activeTag={activeTag} onTagSelect={setActiveTag} />
        </aside>
      </div>
    </div>
  )
}

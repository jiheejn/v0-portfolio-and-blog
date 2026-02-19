"use client"

import { useState } from "react"
import { BlogHeader } from "@/components/blog/blog-header"
import { BlogFeed } from "@/components/blog/blog-feed"
import { BlogSidebar } from "@/components/blog/blog-sidebar"

export default function BlogPage() {
  const [activeTag, setActiveTag] = useState<string | null>(null)

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <BlogHeader />
      <div className="mt-12 flex flex-col gap-16 lg:flex-row">
        <div className="flex-1">
          <BlogFeed activeTag={activeTag} />
        </div>
        <aside className="hidden w-48 shrink-0 lg:block">
          <BlogSidebar activeTag={activeTag} onTagSelect={setActiveTag} />
        </aside>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { BlogHeader } from "@/components/blog/blog-header"
import { BlogFeed } from "@/components/blog/blog-feed"
import { BlogSidebar } from "@/components/blog/blog-sidebar"

export default function BlogPage() {
  const [activeTag, setActiveTag] = useState<string | null>(null)

  return (
    <div>
      <div className="mx-auto max-w-3xl px-6 py-12 pb-0">
        <BlogHeader />
      </div>
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-12 lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <BlogFeed activeTag={activeTag} />
          </div>
          <aside className="lg:col-span-4 lg:block hidden">
            <BlogSidebar activeTag={activeTag} onTagSelect={setActiveTag} />
          </aside>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useMemo } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { blogPosts } from "@/lib/blog-data"
import { ShimmerImage } from "@/components/ui/shimmer-image"

export function BlogFeed({ activeTag }: { activeTag: string | null }) {
  const filteredPosts = useMemo(() => {
    if (!activeTag) return blogPosts
    return blogPosts.filter((post) => post.tags.includes(activeTag))
  }, [activeTag])

  return (
    <div>
      <div className="divide-y divide-border">
        <AnimatePresence mode="popLayout">
          {filteredPosts.map((post) => (
            <motion.article
              key={post.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="group py-6 first:pt-0"
            >
              <Link href={`/blog/${post.slug}`} className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <time className="font-sans text-sm text-muted-foreground">
                      {post.date}
                    </time>
                    <div className="flex gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-secondary px-2 py-0.5 font-sans text-xs text-secondary-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h2 className="mt-2 font-sans text-xl font-semibold leading-tight text-foreground group-hover:underline">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 font-serif text-base leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                </div>
                <div className="relative w-32 shrink-0 overflow-hidden bg-muted aspect-[4/3] md:w-44">
                  <ShimmerImage
                    src={post.image || "/placeholder.svg"}
                    alt=""
                    className="object-cover"
                  />
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

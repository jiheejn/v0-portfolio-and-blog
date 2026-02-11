"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

const blogPosts = [
  {
    id: 1,
    date: "Jan 28, 2026",
    title: "Building Accessible React Components from Scratch",
    excerpt:
      "A deep dive into creating truly accessible UI components with proper ARIA attributes, keyboard navigation, and screen reader support.",
    tags: ["React", "CSS"],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=200&h=200&fit=crop&q=80",
  },
  {
    id: 2,
    date: "Jan 15, 2026",
    title: "Why TypeScript Changed How I Think About Code",
    excerpt:
      "Reflecting on three years of TypeScript development and how static typing transformed my approach to software architecture.",
    tags: ["TypeScript"],
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=200&h=200&fit=crop&q=80",
  },
  {
    id: 3,
    date: "Dec 30, 2025",
    title: "The Art of Component Composition in Modern React",
    excerpt:
      "Exploring patterns for building flexible, reusable components that scale gracefully as your application grows.",
    tags: ["React", "TypeScript"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop&q=80",
  },
  {
    id: 4,
    date: "Dec 12, 2025",
    title: "Designing for Developer Experience",
    excerpt:
      "What product design principles can teach us about building better APIs, CLIs, and developer tools.",
    tags: ["Design"],
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=200&h=200&fit=crop&q=80",
  },
  {
    id: 5,
    date: "Nov 24, 2025",
    title: "Performance Patterns for React Server Components",
    excerpt:
      "Practical strategies for optimizing data fetching, streaming, and caching with the latest React features.",
    tags: ["React", "Next.js", "Performance"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop&q=80",
  },
]

const allTags = Array.from(new Set(blogPosts.flatMap((post) => post.tags)))

export function BlogFeed() {
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const filteredPosts = useMemo(() => {
    if (!activeTag) return blogPosts
    return blogPosts.filter((post) => post.tags.includes(activeTag))
  }, [activeTag])

  return (
    <div>
      {/* Tag Filter Bar */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTag(null)}
          className={`rounded-full px-3 py-1 font-sans text-sm transition-colors ${
            activeTag === null
              ? "bg-foreground text-background"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`rounded-full px-3 py-1 font-sans text-sm transition-colors ${
              activeTag === tag
                ? "bg-foreground text-background"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Filtered Posts */}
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
              <Link href="#" className="flex items-start gap-6">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-muted md:h-24 md:w-24">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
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
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

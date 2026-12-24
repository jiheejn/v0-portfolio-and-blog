"use client"

import { useState } from "react"
import { blogPosts } from "@/lib/blog-data"
import { BlogHeader, PostByline, PostCover } from "./blog-header"
import { BlogFilters } from "./blog-sidebar"
import styles from "./blog.module.css"

export function BlogFeed() {
  const [tag, setTag] = useState<string | null>(null)
  const posts = tag ? blogPosts.filter(post => post.tags.includes(tag)) : blogPosts

  return (
    <section lang="en" className={styles.index}>
      <header className={styles.heading}>
        <BlogHeader />
        <BlogFilters activeTag={tag} onTagSelect={setTag} />
      </header>
      <div aria-live="polite">
        {posts.map((post, i) => (
          <article key={post.slug} className={styles.row}>
            <a href={`/blog/${post.slug}`} className={styles.story}>
              <PostCover post={post} priority={i === 0} />
              <div className={styles.summary}>
                <p className={styles.tags}>{post.tags.join(" · ")}</p>
                <h2>{post.title}</h2>
                <p className={styles.excerpt}>{post.excerpt}</p>
                <PostByline post={post} />
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

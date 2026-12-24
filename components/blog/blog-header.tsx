import type { BlogPost } from "@/lib/blog-data"
import styles from "./blog.module.css"

export function BlogHeader() {
  return (
    <div className={styles.intro}>
      <h1>Blog</h1>
      <p>Game and web development student, sharing what I learn and think as I grow.</p>
    </div>
  )
}

export function PostCover({ post, priority = false }: { post: BlogPost, priority?: boolean }) {
  return (
    <div className={styles.cover} data-v0={post.image === "/posts/v0.avif"}>
      <img src={post.image || "/placeholder.svg"} alt="" width="1080" height="540"
        loading={priority ? "eager" : "lazy"} />
    </div>
  )
}

export function PostByline({ post }: { post: BlogPost }) {
  return (
    <div className={styles.byline}>
      <img src="/profile.png" alt="" width="40" height="40" />
      <span>Jihee Jeon</span>
      <time>{post.date}</time>
    </div>
  )
}

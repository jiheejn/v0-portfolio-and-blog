import { List } from "lucide-react"
import { blogHref } from "@/components/navigation"
import { PortfolioFrame } from "@/components/portfolio/frame"
import type { BlogPost } from "@/lib/blog-data"
import { PostByline, PostCover } from "./blog-header"
import styles from "./blog.module.css"

function inline(text: string) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>
    return part
  })
}

export function BlogPostDetail({ post }: { post: BlogPost }) {
  return (
    <PortfolioFrame active="blog">
      <article lang="en" className={styles.post}>
        <header>
          <div className={styles.topLine}>
            <a className={styles.back} href={blogHref}><List size={18} aria-hidden />Back to Blog</a>
            <span className={styles.tags}>{post.tags.join(" · ")}</span>
          </div>
          <h1>{post.title}</h1>
          <p className={styles.excerpt}>{post.excerpt}</p>
          <PostByline post={post} />
        </header>
        <PostCover post={post} priority />
        <div className={styles.prose}>
          {post.content.split("\n\n").map((paragraph, index) => {
            if (paragraph.startsWith("### ")) return <h3 key={index}>{inline(paragraph.slice(4))}</h3>
            if (paragraph.startsWith("## ")) return <h2 key={index}>{inline(paragraph.slice(3))}</h2>
            if (paragraph.startsWith("- ")) {
              return (
                <ul key={index}>
                  {paragraph.split("\n").map((line, i) => <li key={i}>{inline(line.replace(/^- /, ""))}</li>)}
                </ul>
              )
            }
            return <p key={index}>{inline(paragraph)}</p>
          })}
          <footer>
            <a className={styles.back} href={blogHref}><List size={18} aria-hidden />Back to all posts</a>
          </footer>
        </div>
      </article>
    </PortfolioFrame>
  )
}

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { BlogPost } from "@/lib/blog-data"
import { ShimmerImage } from "@/components/ui/shimmer-image"

export function BlogPostDetail({ post }: { post: BlogPost }) {
  const paragraphs = post.content.split("\n\n")

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1.5 font-sans text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Blog
      </Link>

      <article>
        <header className="mb-8">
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
          <h1 className="mt-4 text-balance font-sans text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 font-serif text-lg leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </header>

        <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden bg-muted">
          <ShimmerImage
            src={post.image}
            alt={post.title}
            priority
            className="object-cover"
          />
        </div>

        <div className="space-y-6">
          {paragraphs.map((paragraph, index) => {
            if (paragraph.startsWith("### ")) {
              return (
                <h3
                  key={index}
                  className="mt-8 mb-3 font-sans text-lg font-semibold tracking-tight text-foreground"
                >
                  {paragraph.replace("### ", "")}
                </h3>
              )
            }

            if (paragraph.startsWith("## ")) {
              return (
                <h2
                  key={index}
                  className="mt-10 mb-4 font-sans text-xl font-semibold tracking-tight text-foreground first:mt-0"
                >
                  {paragraph.replace("## ", "")}
                </h2>
              )
            }

            if (paragraph.startsWith("- ")) {
              const items = paragraph.split("\n").filter((line) => line.startsWith("- "))
              return (
                <ul key={index} className="list-disc space-y-1.5 pl-5 font-serif leading-relaxed text-muted-foreground">
                  {items.map((item, i) => (
                    <li key={i}>
                      {item.replace("- ", "").split(/(\*\*[^*]+\*\*)/).map((part, j) =>
                        part.startsWith("**") && part.endsWith("**") ? (
                          <strong key={j} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
                        ) : (
                          part
                        )
                      )}
                    </li>
                  ))}
                </ul>
              )
            }

            return (
              <p
                key={index}
                className="font-serif text-base leading-relaxed text-muted-foreground"
              >
                {paragraph.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((part, i) => {
                  if (part.startsWith("`") && part.endsWith("`")) {
                    return (
                      <code
                        key={i}
                        className="rounded bg-secondary px-1.5 py-0.5 font-mono text-sm text-secondary-foreground"
                      >
                        {part.slice(1, -1)}
                      </code>
                    )
                  }
                  if (part.startsWith("**") && part.endsWith("**")) {
                    return (
                      <strong key={i} className="font-semibold text-foreground">
                        {part.slice(2, -2)}
                      </strong>
                    )
                  }
                  return part
                })}
              </p>
            )
          })}
        </div>
      </article>

      <footer className="mt-16 border-t border-border pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-sans text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all posts
        </Link>
      </footer>
    </div>
  )
}

import Link from "next/link"

const tags = [
  { name: "React", count: 2 },
  { name: "TypeScript", count: 3 },
  { name: "Design", count: 1 },
  { name: "Performance", count: 2 },
  { name: "CSS", count: 1 },
  { name: "Next.js", count: 1 },
]

export function BlogSidebar() {
  return (
    <div className="sticky top-24">
      <section>
        <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Tags
        </h3>
        <ul className="mt-4 space-y-2">
          {tags.map((tag) => (
            <li key={tag.name}>
              <Link
                href="#"
                className="font-sans text-sm text-foreground transition-colors hover:text-muted-foreground"
              >
                {tag.name} <span className="text-muted-foreground">({tag.count})</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

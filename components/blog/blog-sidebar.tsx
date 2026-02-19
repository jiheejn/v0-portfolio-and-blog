"use client"

const tags = [
  { name: "v0", count: 1 },
]

interface BlogSidebarProps {
  activeTag: string | null
  onTagSelect: (tag: string | null) => void
}

export function BlogSidebar({ activeTag, onTagSelect }: BlogSidebarProps) {
  return (
    <div className="sticky top-24">
      <section>
        <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Tags
        </h3>
        <ul className="mt-4 space-y-2">
          <li>
            <button
              onClick={() => onTagSelect(null)}
              className={`font-sans text-sm transition-colors ${
                activeTag === null
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All
            </button>
          </li>
          {tags.map((tag) => (
            <li key={tag.name}>
              <button
                onClick={() => onTagSelect(activeTag === tag.name ? null : tag.name)}
                className={`font-sans text-sm transition-colors ${
                  activeTag === tag.name
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tag.name} <span className="text-muted-foreground">({tag.count})</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

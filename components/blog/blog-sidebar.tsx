import { blogPosts } from "@/lib/blog-data"
import folio from "@/components/portfolio/folio.module.css"

const tags = new Map<string, number>()
for (const { tags: names } of blogPosts) {
  for (const tag of names) tags.set(tag, (tags.get(tag) ?? 0) + 1)
}

interface BlogFiltersProps {
  activeTag: string | null
  onTagSelect: (tag: string | null) => void
}

export function BlogFilters({ activeTag, onTagSelect }: BlogFiltersProps) {
  return (
    <div className={folio.filters} role="group" aria-label="Tags">
      <button type="button" aria-pressed={activeTag === null} onClick={() => onTagSelect(null)}>All</button>
      {Array.from(tags, ([name, count]) => (
        <button key={name} type="button" aria-pressed={activeTag === name}
          onClick={() => onTagSelect(activeTag === name ? null : name)}>
          {name} ({count})
        </button>
      ))}
    </div>
  )
}

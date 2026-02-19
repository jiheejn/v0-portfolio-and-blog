import { ShimmerImage } from "@/components/ui/shimmer-image"

export function BlogHeader() {
  return (
    <header className="flex items-center gap-6 border-b border-border pb-8">
      <div className="relative size-[132px] shrink-0 overflow-hidden rounded-full bg-muted">
        <ShimmerImage
          src="/profile.png"
          alt="Jihee Jeon"
          priority
          className="object-cover"
        />
      </div>
      <div>
        <h1 className="font-sans text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Jihee Jeon
        </h1>
        <p className="mt-2 max-w-xl font-serif text-lg leading-relaxed text-muted-foreground">
          Game and web development student, sharing what I learn and think as I grow.
        </p>
      </div>
    </header>
  )
}

import Image from "next/image"

export function BlogHeader() {
  return (
    <header className="flex items-center gap-6 border-b border-border pb-8">
      <Image
        src="/profile.png"
        alt="Jihee Jeon"
        width={80}
        height={80}
        className="size-33 shrink-0 rounded-full object-cover"
      />
      <div>
        <h1 className="font-sans text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Jihee Jeon
        </h1>
        <p className="mt-2 max-w-xl font-serif text-lg leading-relaxed text-muted-foreground">
          Frontend developer and writer exploring the intersection of design, 
          technology, and human experience.
        </p>
      </div>
    </header>
  )
}

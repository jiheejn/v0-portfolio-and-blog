import Image from "next/image"
import { Github, Linkedin, Twitter } from "lucide-react"

const socialLinks = [
  { name: "GitHub", icon: Github, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
]

export function AboutHeader() {
  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      <div className="relative h-40 w-40 overflow-hidden rounded-full bg-muted">
        <Image
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80"
          alt="Alex Chen"
          fill
          className="object-cover"
          priority
        />
      </div>
      <h1 className="mt-6 font-sans text-2xl font-bold tracking-tight text-foreground">
        Alex Chen
      </h1>
      <p className="mt-1 font-sans text-sm text-muted-foreground">
        Frontend Developer
      </p>
      <div className="mt-4 flex items-center gap-4">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label={link.name}
          >
            <link.icon className="h-5 w-5" />
          </a>
        ))}
      </div>
    </div>
  )
}

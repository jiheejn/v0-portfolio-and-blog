import { Github, Linkedin } from "lucide-react"
import { ShimmerImage } from "@/components/ui/shimmer-image"

const socialLinks = [
  { name: "GitHub", icon: Github, href: "https://github.com/jiheejn/" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/jiheejn/" },
]

export function AboutHeader() {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative h-40 w-40 overflow-hidden rounded-full bg-muted">
        <ShimmerImage
          src="/profile.png"
          alt="Jihee Jeon"
          priority
          className="object-cover"
        />
      </div>
      <h1 className="mt-6 font-sans text-2xl font-bold tracking-tight text-foreground">
        Jihee Jeon
      </h1>
      <p className="mt-1 font-sans text-sm text-muted-foreground">
        {"Developer & Designer"}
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

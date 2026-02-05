import Image from "next/image"
import { Github, Linkedin, Twitter } from "lucide-react"

const socialLinks = [
  { name: "GitHub", icon: Github, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
]

export function AboutHeader() {
  return (
    <div className="flex flex-col items-center lg:items-start">
      <div className="relative h-48 w-48 overflow-hidden rounded-lg bg-muted">
        <Image
          src="profile.png"
          alt="Jihee Jeon"
          fill
          className="object-cover"
          priority
        />
      </div>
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

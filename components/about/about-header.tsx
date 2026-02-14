import Image from "next/image"
import { Github, Linkedin } from "lucide-react"

const socialLinks = [
  { name: "GitHub", icon: Github, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
]

export function AboutHeader() {
  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      <div className="relative h-36 w-36 overflow-hidden rounded-full bg-muted lg:h-44 lg:w-44">
        <Image
          src="profile.png"
          alt="Jihee Jeon"
          fill
          className="object-cover"
          priority
        />
      </div>
      <h1 className="mt-6 font-sans text-3xl font-bold tracking-wide text-foreground lg:text-4xl">
        Jihee Jeon
      </h1>
      <p className="mt-2 font-sans text-sm tracking-wider text-muted-foreground uppercase">
        {"Developer & Designer"}
      </p>
      <div className="mt-5 flex items-center gap-5">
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

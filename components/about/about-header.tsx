import Image from "next/image"
import { Github, Linkedin } from "lucide-react"

const socialLinks = [
  { name: "GitHub", icon: Github, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
]

export function AboutHeader() {
  return (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left border-b lg:border-none pb-8 lg:pb-0">
      {/* Sharp square image feels more 'editorial' and trendy than a circle */}
      <div className="relative h-48 w-48 overflow-hidden bg-muted grayscale hover:grayscale-0 transition-all duration-500 ease-in-out">
        <Image
          src="profile.png"
          alt="Jihee Jeon"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="mt-8">
        <h1 className="font-serif text-4xl font-medium tracking-tight text-foreground">
          Jihee Jeon
        </h1>
        <p className="mt-2 font-sans text-base font-medium uppercase tracking-widest text-muted-foreground/80">
          Developer & Designer
        </p>

        {/* Subtle, clean social bar */}
        <div className="mt-6 flex items-center justify-center lg:justify-start gap-5">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label={link.name}
            >
              <link.icon className="h-5 w-5 transition-transform group-hover:scale-110" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
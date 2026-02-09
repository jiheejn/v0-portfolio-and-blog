"use client"

import { useState } from "react"
import Image from "next/image"
import { ExternalLink, Github, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectModal } from "./project-modal"

const projects = [
  {
    id: 1,
    title: "Blog",
    description: "A modern project management app with real-time collaboration, kanban boards, and team analytics.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    image: "placeholder.jpg",
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Giggles",
    description: "An AI-powered color palette generator that creates harmonious color schemes from natural language.",
    techStack: ["React", "OpenAI", "Tailwind CSS", "Vercel"],
    image: "placeholder.jpg",
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "GobboVR",
    description: "A React form library with built-in validation, accessible components, and TypeScript-first design.",
    techStack: ["React", "TypeScript", "Zod", "npm"],
    image: "gobbovr-main.png",
    demoUrl: "#",
    githubUrl: "#",
    pdfUrl: "/pdfs/gobbovr.pdf",
  },
  {
    id: 4,
    title: "RamBuz",
    description: "A colorful 3D action high-score game developed by a team of five students at HTW Berlin, focused on fast, satisfying gameplay and strong visual feedback.",
    techStack: ["Unity", "C#", "Blender", "Github"],
    image: "rambuz-main.png",
    demoUrl: "#",
    githubUrl: "#",
    pdfUrl: "/pdfs/rambuz.pdf",
    content: {
      sections: [
        { type: "image" as const, content: "rambuz-main.png" },
        {
          type: "text" as const,
          content: `## Overview\n\nRAMBUZ is a colorful 3D action high-score game developed by a team of five students at HTW Berlin. The project focused on fast, satisfying gameplay, strong visual feedback, and a playful, accessible game feel.\n\n## Role: Game Design & Technical Development\n\nI was involved in multiple parts of the project, from game design decisions to technical implementation. I worked closely with the team to shape core mechanics, support the overall game feel, and help turn design ideas into a playable experience.\n\n## Responsibilities\n\n- Contributed to core gameplay mechanics and overall game feel\n- Participated in technical problem-solving during development\n- Supported visual and interaction design to ensure clear player feedback\n- Collaborated closely with team members across design and development\n\nThis project strengthened my interest in being involved across different stages of development and working closely with others to refine ideas through iteration and playtesting.`
        },
      ]
    },
  },
  {
    id: 5,
    title: "Super Position",
    description: "A code snippet manager with syntax highlighting, tags, and quick search for developers.",
    techStack: ["React", "Electron", "SQLite", "Prism"],
    image: "superposition-main.png",
    demoUrl: "#",
    githubUrl: "#",
    pdfUrl: "/pdfs/superposition.pdf",
  },
]

export function ProjectGrid() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleProjectClick = (project: typeof projects[0]) => {
    setSelectedProject(project)
    setModalOpen(true)
  }

  return (
    <>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            onClick={() => handleProjectClick(project)}
            className="group cursor-pointer flex flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative aspect-[3/2] overflow-hidden bg-muted">
              <Image
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                fill
                priority={project.id === 1}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-sans text-lg font-semibold text-card-foreground">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 font-serif text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-secondary px-2 py-0.5 font-sans text-xs text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex w-full gap-2">
                <Button
                  asChild
                  size="sm"
                  className="flex-1 font-sans text-xs"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.pdfUrl ? (
                    <a href={project.pdfUrl} target="_blank" rel="noopener noreferrer">
                      <FileText className="mr-1.5 h-3.5 w-3.5" />
                      Details
                    </a>
                  ) : (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent font-sans text-xs"
                  onClick={(e) => e.stopPropagation()}
                >
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-1.5 h-3.5 w-3.5" />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </>
  )
}

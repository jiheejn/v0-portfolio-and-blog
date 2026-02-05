"use client"

import { useState } from "react"
import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectModal } from "./project-modal"

const projects = [
  {
    id: 1,
    title: "Giggles",
    description: "A modern project management app with real-time collaboration, kanban boards, and team analytics.",
    techStack: ["Next.js", "React", "Java", "Spring Boot", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&q=80",
    demoUrl: "https://giggles-frontend.vercel.app/",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Palette",
    description: "An AI-powered color palette generator that creates harmonious color schemes from natural language.",
    techStack: ["React", "OpenAI", "Tailwind CSS", "Vercel"],
    image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=600&h=400&fit=crop&q=80",
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "DevBlog Engine",
    description: "A headless CMS optimized for developer blogs with MDX support, syntax highlighting, and SEO tools.",
    techStack: ["Next.js", "MDX", "Contentlayer", "Vercel"],
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop&q=80",
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "FormKit",
    description: "A React form library with built-in validation, accessible components, and TypeScript-first design.",
    techStack: ["React", "TypeScript", "Zod", "npm"],
    image: "https://images.unsplash.com/photo-1555421689-d68471e189f2?w=600&h=400&fit=crop&q=80",
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 5,
    title: "Metrics Dashboard",
    description: "A real-time analytics dashboard for tracking web performance, user behavior, and conversion rates.",
    techStack: ["Next.js", "D3.js", "ClickHouse", "WebSockets"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&q=80",
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 6,
    title: "Snippets",
    description: "A code snippet manager with syntax highlighting, tags, and quick search for developers.",
    techStack: ["React", "Electron", "SQLite", "Prism"],
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&h=400&fit=crop&q=80",
    demoUrl: "#",
    githubUrl: "#",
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
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                    Live Demo
                  </a>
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

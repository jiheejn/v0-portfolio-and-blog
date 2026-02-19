"use client"

import { useState } from "react"
import { ExternalLink, Github, FileText, Gamepad2 } from "lucide-react"
import { ShimmerImage } from "@/components/ui/shimmer-image"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ProjectModal } from "./project-modal"

const projects = [
  {
    id: 1,
    title: "Personal Blog",
    description: "A lightweight personal site built using Vercel's v0 AI tool to document projects, reflect on learning, and experiment with a simple publishing workflow.",
    techStack: ["Next.js", "React", "Vercel", "v0"],
    image: "/projects/personal-blog-main.jpg",
    demoUrl: "#",
    githubUrl: "#",
    content: {
      sections: [
        { type: "image" as const, content: "/projects/personal-blog-main.jpg" },
        {
          type: "text" as const,
          content: `## Overview\n\nThis project was created as a fast, first version of my personal blog and portfolio using v0, an AI-powered UI prototyping tool by Vercel.\n\nThe focus was on clarity, structure, and publishing rather than feature complexity or custom implementation.\n\n## My Focus\n\n- Adapting and refining AI-generated layouts to fit my content and goals\n- Adjusting design details, structure, and copy for clarity and usability\n- Fast iteration from idea to a published site\n\n## Why it matters\n\nThis project reflects my approach to building: choosing the right tools, shipping efficiently, and focusing on communication and iteration over technical complexity when appropriate.`
        },
      ]
    },
  },
  {
    id: 2,
    title: "Giggles",
    description: "A lightweight web platform designed to help developers, designers, and product-minded creatives find partners for personal side projects.",
    techStack: ["Java", "Spring Boot", "React", "Next.js", "PostgreSQL"],
    image: "/projects/giggles-main.jpg",
    demoUrl: "https://giggles-frontend.vercel.app/",
    githubUrl: "#",
    content: {
      sections: [
        { type: "image" as const, content: "/projects/giggles-main.jpg" },
        {
          type: "text" as const,
          content: `## Project Overview\n\nGiggles is a lightweight web platform designed to help developers, designers, and product-minded creatives find partners for personal side projects. The goal was to create an easy and approachable space where people can connect based on the roles and skills they're looking for, without the friction of complex platforms.\n\n## Key Idea\n\nMany side projects fail not because of ideas, but because people lack the right collaborators. Giggles focuses on making it simple to find project partners by role and tech focus, encouraging small teams to grow together through hands-on projects.\n\n## Core Features\n\n- Browse and post side project ideas\n- Filter projects by required role (developer, designer, PM, etc.)\n- Filter by technology stack to quickly find relevant matches\n\nReal-time chat and language-based filtering are planned features for future iterations.\n\n## My Role & Responsibilities\n\nRole: Concept, Design & Full-Stack Development\n\nThis was my first personal web project after completing an additional semester of computer science courses at university. I planned and developed the project independently, aiming to experience the entire web development process at a manageable scale.\n\n### What I worked on\n\n- Defined the product concept and feature scope\n- Designed the UI/UX and created wireframes and layouts\n- Implemented a RESTful backend using Spring Boot and SQL\n- Connected frontend and backend into a functional web application\n- Set up the project using Docker for a structured development environment\n\n## Learning Focus\n\nRather than building as fast as possible, I focused on learning unfamiliar concepts properly and applying them step by step. Through this project, I gained hands-on experience with RESTful APIs, backend architecture, databases, and basic deployment workflows. It was also my first time designing a web interface, during which I learned to use Figma as part of the design process.\n\n## Timeline\n\nDevelopment period: 3 months\n\nThe project prioritized learning and understanding the full development lifecycle over speed, making it a valuable foundation for future, more complex web projects.`
        },
      ]
    },
  },
  {
    id: 3,
    title: "GobboVR",
    description: "A fantasy VR adventure game developed by a team of five during a three-week game jam, exploring VR-native mechanics such as spatial combat and movement.",
    techStack: ["Unity", "C#", "Blender", "Github"],
    image: "/projects/gobbovr-main.png",
    demoUrl: "#",
    githubUrl: "#",
    pdfUrl: "/pdfs/gobbovr.pdf",
    itchUrl: "",
    content: {
      sections: [
        { type: "image" as const, content: "/projects/gobbovr-main.png" },
        {
          type: "text" as const,
          content: `## Overview\n\nGobboVR is a fantasy VR adventure game developed by a team of five during a three-week game jam.\n\nThe project explored VR-native mechanics such as spatial combat and movement, focusing on immersion and physical interaction.\n\n## My Role\n\nRole: Game Design & Technical Development\n\nI worked across game design and development, helping shape VR-specific mechanics and interactions. My focus was on translating design ideas into intuitive, physical experiences that work naturally in virtual reality.\n\n## Responsibilities\n\n- Co-designed and implemented core VR gameplay systems\n- Worked on interaction and movement mechanics tailored to VR\n- Contributed to VR-friendly UI and interaction design\n- Supported environment design with performance-aware assets\n- Collaborated closely with the team to scope and refine features within a short timeframe\n\nThis project deepened my understanding of VR design constraints and showed me how important clear interaction design and focused scoping are when building immersive experiences under tight deadlines.`
        },
      ]
    },
  },
  {
    id: 4,
    title: "RamBuz",
    description: "A colorful 3D action high-score game developed by a team of five students at HTW Berlin, focused on fast, satisfying gameplay and strong visual feedback.",
    techStack: ["Unity", "C#", "Blender", "Github"],
    image: "/projects/rambuz-main.png",
    demoUrl: "#",
    githubUrl: "#",
    pdfUrl: "/pdfs/rambuz.pdf",
    itchUrl: "https://lulujuga.itch.io/rambuz",
    content: {
      sections: [
        { type: "image" as const, content: "/projects/rambuz-main.png" },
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
    description: "A sci-fi exploration 2D game where players manipulate the environment itself to progress, focused on spatial interaction and translating abstract ideas into playable systems.",
    techStack: ["Unity", "C#", "Procreate", "Github"],
    image: "/projects/superposition-main.png",
    demoUrl: "#",
    githubUrl: "#",
    pdfUrl: "/pdfs/superposition.pdf",
    itchUrl: "",
    content: {
      sections: [
        { type: "image" as const, content: "/projects/superposition-main.png" },
        {
          type: "text" as const,
          content: `## Overview\n\nSuper Position is a sci-fi exploration 2D game where players manipulate the environment itself to progress. The project focused on spatial interaction, experimentation, and translating abstract ideas into playable systems.\n\n## Role: Game Design & Technical Development\n\nI worked across game design and development, focusing on building interactive systems and shaping how players explore and interact with the world. My role sat between design ideas and technical implementation.\n\n## Responsibilities\n\n- Designed and implemented core interaction systems\n- Developed gameplay-supporting systems such as inventory, dialogue, and menus\n- Built environment interactions that respond directly to player input\n- Contributed to UI, visual design, and overall game atmosphere\n- Worked closely with the team to iterate on mechanics and usability\n\nThis project highlighted the gap between developer logic and player logic, and taught me the importance of testing, observation, and iteration to improve clarity and usability.`
        },
      ]
    },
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
              <ShimmerImage
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                priority={project.id <= 3}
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
                {project.itchUrl !== undefined ? (
                  project.itchUrl ? (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent font-sans text-xs"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a href={project.itchUrl} target="_blank" rel="noopener noreferrer">
                        <Gamepad2 className="mr-1.5 h-3.5 w-3.5" />
                        Itch.io
                      </a>
                    </Button>
                  ) : (
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="flex-1" onClick={(e) => e.stopPropagation()}>
                            <Button
                              variant="outline"
                              size="sm"
                              disabled
                              className="w-full bg-transparent font-sans text-xs"
                            >
                              <Gamepad2 className="mr-1.5 h-3.5 w-3.5" />
                              Itch.io
                            </Button>
                          </span>
                        </TooltipTrigger>
                        <TooltipContent side="bottom">
                          <p>Currently not available</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  )
                ) : (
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
                )}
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

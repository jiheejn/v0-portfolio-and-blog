"use client"

import { X, ExternalLink, Github, FileText, Gamepad2 } from "lucide-react"
import { ShimmerImage } from "@/components/ui/shimmer-image"
import {
  Dialog,
  DialogContent,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface Project {
  id: number
  title: string
  description: string
  techStack: string[]
  image: string
  demoUrl: string
  githubUrl: string
  pdfUrl?: string
  itchUrl?: string
  content?: {
    sections: Array<{
      type: "image" | "text"
      content: string
    }>
  }
}

interface ProjectModalProps {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProjectModal({ project, open, onOpenChange }: ProjectModalProps) {
  if (!project) return null

  // Default content sections if not provided
  const sections = project.content?.sections || [
    { type: "image" as const, content: project.image },
    {
      type: "text" as const,
      content: `## Overview\n\n${project.description}\n\n## Tech Stack\n\nThis project was built using ${project.techStack.join(", ")}.\n\n## Key Features\n\n- Modern, responsive design\n- Optimized performance\n- Clean, maintainable code architecture\n- Comprehensive documentation`
    },
    { type: "image" as const, content: project.image },
    {
      type: "text" as const,
      content: `## Development Process\n\nThe development focused on creating a seamless user experience while maintaining code quality and performance standards.\n\n## Challenges & Solutions\n\nThroughout the project, various technical challenges were addressed with innovative solutions, ensuring the final product meets high standards of quality.`
    },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="bg-black/60" />
        <DialogContent
          showCloseButton={false}
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-50 flex h-[90vh] w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-none border border-border bg-background p-0 shadow-2xl gap-0"
        >
          {/* Sticky Header */}
          <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background px-6 py-4">
            <DialogTitle className="font-sans text-xl font-semibold text-foreground">
              {project.title}
            </DialogTitle>
            <div className="flex items-center gap-3">
              <Button asChild size="sm" className="font-sans text-xs">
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
                  <Button asChild variant="outline" size="sm" className="bg-transparent font-sans text-xs">
                    <a href={project.itchUrl} target="_blank" rel="noopener noreferrer">
                      <Gamepad2 className="mr-1.5 h-3.5 w-3.5" />
                      Itch.io
                    </a>
                  </Button>
                ) : (
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span>
                          <Button
                            variant="outline"
                            size="sm"
                            disabled
                            className="bg-transparent font-sans text-xs"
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
                <Button asChild variant="outline" size="sm" className="bg-transparent font-sans text-xs">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-1.5 h-3.5 w-3.5" />
                    GitHub
                  </a>
                </Button>
              )}
              <DialogClose className="ml-2 p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                <X className="h-5 w-5" />
                <span className="sr-only">Close</span>
              </DialogClose>
            </div>
          </header>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="space-y-8 pb-8">
              {sections.map((section, index) => (
                <div key={index}>
                  {section.type === "image" ? (
                    <div className="relative aspect-video w-full bg-muted">
                      <ShimmerImage
                        src={section.content || "/placeholder.svg"}
                        alt={`${project.title} screenshot`}
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="px-8">
                      <div className="prose prose-neutral max-w-none">
                        {section.content.split("\n\n").map((paragraph, pIndex) => {
                          if (paragraph.startsWith("## ")) {
                            return (
                              <h2 key={pIndex} className="mt-6 mb-3 font-sans text-lg font-semibold text-foreground first:mt-0">
                                {paragraph.replace("## ", "")}
                              </h2>
                            )
                          }
                          if (paragraph.startsWith("- ")) {
                            const items = paragraph.split("\n").filter(item => item.startsWith("- "))
                            return (
                              <ul key={pIndex} className="my-3 list-disc space-y-1.5 pl-5 font-serif text-muted-foreground">
                                {items.map((item, iIndex) => (
                                  <li key={iIndex} className="leading-relaxed">
                                    {item.replace("- ", "")}
                                  </li>
                                ))}
                              </ul>
                            )
                          }
                          return (
                            <p key={pIndex} className="my-3 font-serif leading-relaxed text-muted-foreground">
                              {paragraph}
                            </p>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}

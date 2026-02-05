const skills = {
  "Languages & Frameworks": [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
  ],
  "Styling & Design": [
    "Tailwind CSS",
    "CSS-in-JS",
    "Figma",
    "Design Systems",
    "Responsive Design",
  ],
  "Tools & Platforms": [
    "Git",
    "Vercel",
    "AWS",
    "PostgreSQL",
    "Prisma",
    "Docker",
  ],
  "Practices": [
    "Accessibility",
    "Performance",
    "Testing",
    "CI/CD",
    "Agile",
  ],
}

export function AboutSkills() {
  return (
    <div>
      <h2 className="font-sans text-xl font-semibold tracking-tight text-foreground">
        Skills & Technologies
      </h2>
      <div className="mt-6 space-y-6">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="font-sans text-sm font-medium text-muted-foreground">
              {category}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-secondary px-3 py-1 font-sans text-sm text-secondary-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const skills = {
  "Languages & Frameworks": [
    "Java",
    "Spring Boot",
    "React",
    "Next.js",
    "C#",
  ],
  "Design Tools": [
    "Figma",
    "Photoshop",
    "Procreate",
    "Blender",
  ],
  "Game Development": [
    "Unity",
    "Unreal",
  ],
}

export function AboutSkills() {
  return (
    <div>
      <h2 className="font-sans text-2xl font-semibold tracking-wide text-foreground">
        Skills
      </h2>
      <div className="mt-6 space-y-8">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="font-sans text-sm font-medium tracking-wider text-muted-foreground uppercase">
              {category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-3">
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

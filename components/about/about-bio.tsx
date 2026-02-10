export function AboutBio() {
  return (
    <div className="prose prose-neutral max-w-none">
      <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground">
        About Me
      </h2>
      <div className="mt-4 space-y-4 font-serif text-base leading-relaxed text-muted-foreground">
        <p>
          {"I'm a Game Design student at HTW Berlin who enjoys shaping projects from the initial idea to a finished product. I'm especially motivated by being involved in the entire development process from concept and design to implementation and refinement."}
        </p>
        <p>
          {"Alongside game development, I've recently started exploring web development through self-study and computer science courses at university. This helped me approach development in a more structured way, and I'm continuously building on this foundation through practice and new projects."}
        </p>
        <p>
          I value learning through hands-on work and enjoy growing in teams that value communication and ownership. Outside of development, I enjoy drawing, anime, music, and long walks. I also enjoy climbing and running regularly, which helps me stay focused and consistent.
        </p>
        <p>
          {"I'm currently seeking a mandatory internship where I can contribute to real projects, learn from experienced teams. I'm excited to learn wherever I can add value."}
        </p>
      </div>

      <div className="mt-10">
        <h3 className="font-sans text-xl font-semibold tracking-tight text-foreground">
          Education
        </h3>
        <div className="mt-4 space-y-4">
          <div className="flex flex-col gap-1">
            <span className="font-sans text-sm text-muted-foreground">2021 - 2026</span>
            <span className="font-sans text-base font-medium text-foreground">HTW Berlin</span>
            <span className="font-serif text-sm text-muted-foreground">Game Design</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-sans text-sm text-muted-foreground">2017 - 2019</span>
            <span className="font-sans text-base font-medium text-foreground">Sungkonghoe University</span>
            <span className="font-serif text-sm text-muted-foreground">English Literature</span>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h3 className="font-sans text-xl font-semibold tracking-tight text-foreground">
          Languages
        </h3>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 font-sans text-sm text-secondary-foreground">
            English (fluent)
          </span>
          <span className="rounded-full bg-secondary px-3 py-1 font-sans text-sm text-secondary-foreground">
            Deutsch (fluent)
          </span>
          <span className="rounded-full bg-secondary px-3 py-1 font-sans text-sm text-secondary-foreground">
            Korean (native)
          </span>
        </div>
      </div>
    </div>
  )
}

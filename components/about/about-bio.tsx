export function AboutBio() {
  return (
    <div className="prose prose-neutral max-w-none">
      <h2 className="font-sans text-3xl font-bold tracking-tight text-foreground">
        About Me
      </h2>
      <div className="mt-4 space-y-4 font-serif text-base leading-relaxed text-muted-foreground">
        <p>
          I am a frontend developer and writer based in San Francisco, passionate 
          about crafting accessible, performant, and delightful user experiences. 
          My work lies at the intersection of design and engineering, where I 
          strive to build interfaces that are both beautiful and functional.
        </p>
        <p>
          Currently, I work as a Senior Frontend Engineer at a fintech startup, 
          where I lead the development of our design system and contribute to 
          core product features. Previously, I spent three years at a design 
          agency, collaborating with clients ranging from early-stage startups 
          to Fortune 500 companies.
        </p>
        <p>
          When I am not coding, you will find me writing about web development, 
          exploring coffee shops around the city, or hiking in the nearby 
          mountains. I believe in the power of sharing knowledge and regularly 
          contribute to open source projects and developer communities.
        </p>
        <p>
          I am always interested in connecting with fellow developers, designers, 
          and anyone curious about the web. Feel free to reach out through any 
          of my social channels.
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
            English
          </span>
          <span className="rounded-full bg-secondary px-3 py-1 font-sans text-sm text-secondary-foreground">
            Deutsch
          </span>
          <span className="rounded-full bg-secondary px-3 py-1 font-sans text-sm text-secondary-foreground">
            Korean
          </span>
        </div>
      </div>
    </div>
  )
}

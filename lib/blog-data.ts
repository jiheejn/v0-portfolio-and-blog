export interface BlogPost {
  id: number
  slug: string
  date: string
  title: string
  excerpt: string
  tags: string[]
  image: string
  content: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "building-accessible-react-components",
    date: "Jan 28, 2026",
    title: "Building Accessible React Components from Scratch",
    excerpt:
      "A deep dive into creating truly accessible UI components with proper ARIA attributes, keyboard navigation, and screen reader support.",
    tags: ["React", "CSS"],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop&q=80",
    content: `When building UI components, accessibility is often treated as an afterthought. But creating truly accessible components from the ground up leads to better experiences for everyone, not just users with disabilities.

## Why Accessibility Matters

Accessibility isn't just about compliance. It's about building products that work for the widest possible audience. Screen readers, keyboard navigation, and proper ARIA attributes are the foundation of inclusive design.

## Starting with Semantic HTML

The first step is always choosing the right HTML element. A button should be a \`<button>\`, not a styled \`<div>\`. Semantic elements come with built-in accessibility features like keyboard interaction and screen reader announcements.

## ARIA Attributes Done Right

When semantic HTML isn't enough, ARIA attributes fill the gap. But they should enhance, not replace, native semantics:

- Use \`aria-label\` for elements without visible text
- Use \`aria-describedby\` for additional context
- Use \`aria-live\` for dynamic content updates
- Avoid \`aria-hidden\` on focusable elements

## Keyboard Navigation

Every interactive element should be reachable and operable with a keyboard. This means managing focus order, implementing focus traps in modals, and providing visible focus indicators.

## Testing Your Components

Use a combination of automated tools like axe-core and manual testing with screen readers. No single tool catches everything, so a multi-layered approach is essential.

Building accessible components takes practice, but once it becomes part of your workflow, it's second nature. Your users will thank you.`,
  },
  {
    id: 2,
    slug: "why-typescript-changed-how-i-think",
    date: "Jan 15, 2026",
    title: "Why TypeScript Changed How I Think About Code",
    excerpt:
      "Reflecting on three years of TypeScript development and how static typing transformed my approach to software architecture.",
    tags: ["TypeScript"],
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=600&fit=crop&q=80",
    content: `Three years ago, I started using TypeScript on a whim. Today, I can't imagine writing JavaScript without it. Here's how static typing fundamentally changed my approach to building software.

## The Initial Resistance

Like many developers, I initially saw TypeScript as unnecessary overhead. Why spend time writing types when JavaScript works fine? The turning point came when I spent an entire afternoon debugging a bug caused by passing the wrong argument type to a function.

## Thinking in Types First

TypeScript taught me to think about data shapes before writing logic. Defining interfaces and types first forces you to consider the contract between different parts of your application.

## Better API Design

When you define clear types for function parameters and return values, your APIs become self-documenting. Colleagues can understand what a function expects without reading its implementation.

## Catching Bugs at Compile Time

The most obvious benefit is catching type errors before they reach production. But it goes beyond that. TypeScript catches:

- Null reference errors with strict null checks
- Missing properties on objects
- Incorrect function signatures
- Unreachable code paths

## The Tradeoffs

TypeScript isn't perfect. Generic types can become complex, build times increase, and there's a learning curve. But for any project beyond a simple script, the benefits far outweigh the costs.

TypeScript didn't just add types to my code. It changed how I think about software architecture entirely.`,
  },
  {
    id: 3,
    slug: "component-composition-in-modern-react",
    date: "Dec 30, 2025",
    title: "The Art of Component Composition in Modern React",
    excerpt:
      "Exploring patterns for building flexible, reusable components that scale gracefully as your application grows.",
    tags: ["React", "TypeScript"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80",
    content: `Component composition is the backbone of scalable React applications. Instead of building monolithic components, composing smaller, focused pieces leads to more maintainable and flexible code.

## The Composition Pattern

Instead of passing dozens of props to a single component, break it into composable pieces that work together. Think of it like building with LEGO, each piece is simple, but together they create something complex.

## Compound Components

Compound components share state implicitly through context, allowing related components to communicate without prop drilling:

A Tabs component might expose Tab and TabPanel sub-components that coordinate automatically through shared context.

## Render Props and Children

Passing render functions as children gives consumers full control over rendering while the parent handles logic. This inverts the control and makes components incredibly flexible.

## Slots Pattern

Inspired by Web Components, the slots pattern lets you define named areas in a component where consumers can inject their own content. This is especially useful for layout components.

## When to Compose vs. Configure

Not everything needs composition. Simple, self-contained components work fine with props. Reach for composition when you find yourself adding boolean props like \`showHeader\` or \`hideFooter\`.

The best React components are like good sentences: clear, purposeful, and easy to combine with others.`,
  },
  {
    id: 4,
    slug: "designing-for-developer-experience",
    date: "Dec 12, 2025",
    title: "Designing for Developer Experience",
    excerpt:
      "What product design principles can teach us about building better APIs, CLIs, and developer tools.",
    tags: ["Design"],
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&h=600&fit=crop&q=80",
    content: `Developer Experience (DX) is just User Experience (UX) for developers. The same principles that make consumer products intuitive can make APIs, CLIs, and developer tools a joy to use.

## First Impressions Matter

The onboarding experience for a developer tool is as critical as the onboarding flow for a consumer app. A clear README, quick-start guide, and working examples can make or break adoption.

## Sensible Defaults

Good tools work out of the box. They don't require extensive configuration to get started. Convention over configuration isn't just a Rails motto, it's a universal DX principle.

## Error Messages as Documentation

Cryptic error messages are the equivalent of a broken 404 page. Good error messages should tell developers what went wrong, why it happened, and how to fix it.

## Consistency and Predictability

APIs should follow consistent naming conventions and patterns. If one endpoint returns data in a certain shape, all endpoints should follow the same pattern.

## Progressive Disclosure

Don't overwhelm new users with every option. Start simple and let developers discover advanced features as they need them. This applies to documentation structure, API design, and CLI interfaces.

## The Empathy Gap

The biggest challenge in DX is the empathy gap. As tool creators, we forget what it's like to be a beginner. Regular user testing with developers of all skill levels helps bridge this gap.

Great developer tools don't just work, they feel right. Invest in DX the same way you'd invest in UX.`,
  },
  {
    id: 5,
    slug: "performance-patterns-react-server-components",
    date: "Nov 24, 2025",
    title: "Performance Patterns for React Server Components",
    excerpt:
      "Practical strategies for optimizing data fetching, streaming, and caching with the latest React features.",
    tags: ["React", "Next.js", "Performance"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=80",
    content: `React Server Components represent a fundamental shift in how we build React applications. Understanding the performance patterns they enable is key to building fast, efficient web apps.

## Server vs. Client Components

The first decision is which components run on the server and which run on the client. Server Components handle data fetching and heavy computation, while Client Components handle interactivity.

## Streaming and Suspense

Streaming allows the server to send HTML as it's generated, rather than waiting for everything to be ready. Combined with Suspense boundaries, this means users see content progressively.

## Data Fetching Patterns

With Server Components, you can fetch data directly in your components without useEffect or external libraries. But there are patterns to keep in mind:

- Fetch data as close to where it's used as possible
- Use parallel fetching with Promise.all for independent requests
- Leverage caching to avoid redundant fetches

## Caching Strategies

Next.js provides multiple caching layers. Understanding when to use each one is critical:

- Request memoization for duplicate fetches in a single render
- Data cache for persistent server-side caching
- Full route cache for static pages
- Router cache for client-side navigation

## Avoiding Waterfalls

The biggest performance killer is sequential data fetching. When one fetch depends on another, use parallel patterns or restructure your component tree to avoid waterfalls.

## Measuring Performance

Use tools like Web Vitals, Lighthouse, and the React DevTools profiler to measure real-world performance. Optimize based on data, not assumptions.

Server Components aren't just a new API. They're a new mental model for building performant React applications.`,
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getAllSlugs(): string[] {
  return blogPosts.map((post) => post.slug)
}

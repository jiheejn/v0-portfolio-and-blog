import { Mail } from "lucide-react"
import styles from "./portfolio/folio.module.css"

export const email = "jiheejn@gmail.com"
export const blogHref = "/blog"
const pages = [
  { key: "work", label: "Work", href: "/" },
  { key: "about", label: "About", href: "/about" },
  { key: "blog", label: "Blog", href: blogHref },
] as const

export type Section = (typeof pages)[number]["key"]

export function Navigation({ active }: { active: Section }) {
  return (
    <header className={styles.nav}>
      <a className={styles.wordmark} href="/" aria-label="Jihee Jeon 포트폴리오">
        <img src="/folio/mark.png" alt="" width="43" height="29" />
        <span>JIHEEJN</span>
      </a>
      <nav aria-label="주 메뉴">
        {pages.map(({ key, label, href }) => (
          <a key={key} href={href} aria-current={key === active ? "page" : undefined}>{label}</a>
        ))}
        <a className={styles.contact} href={"mailto:" + email} aria-label="전지희에게 이메일 보내기">
          <Mail size={17} strokeWidth={1.7} aria-hidden /><span>Contact</span>
        </a>
      </nav>
    </header>
  )
}

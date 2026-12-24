import type { ReactNode } from "react"
import { Navigation, email, type Section } from "@/components/navigation"
import styles from "./folio.module.css"

export function PortfolioFrame({ active, children }: { active: Section, children: ReactNode }) {
  return (
    <div className={styles.canvas} lang="ko">
      <Navigation active={active} />
      {children}
      <footer className={styles.footer}>
        <div><a className={styles.email} href={"mailto:" + email}>{email}</a></div>
        <div className={styles.links}>
          <a href="https://github.com/jiheejn/">GitHub</a>
          <a href="https://www.linkedin.com/in/jiheejn/">LinkedIn</a>
          <span>© 2026 Jihee Jeon</span>
        </div>
      </footer>
    </div>
  )
}

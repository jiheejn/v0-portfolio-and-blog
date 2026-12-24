import type { Metadata } from "next"
import { PortfolioFrame } from "@/components/portfolio/frame"
import styles from "@/components/portfolio/folio.module.css"

export const metadata: Metadata = {
  title: "About | Jihee Jeon",
  description: "게임과 모바일 앱을 기획하고, 디자인하고, 직접 구현합니다.",
}

export default function AboutPage() {
  return (
    <PortfolioFrame active="about">
      <article className={styles.about}>
        <div className={styles.portrait}>
          <img src="/profile.png" alt="전지희" width="400" height="400" />
        </div>
        <div className={styles.aboutText}>
          <p className={styles.role}>Product Designer</p>
          <h1>Jihee Jeon</h1>
          <p className={styles.intro}>게임과 모바일 앱을 기획하고, 디자인하고, 직접 구현합니다.</p>
          <section>
            <h2>Education</h2>
            <dl>
              <dt>2022.10 – Present</dt><dd>HTW Berlin · Game Design</dd>
              <dt>2017.03 – 2019.03</dt><dd>성공회대학교 · 영어영문학과</dd>
            </dl>
          </section>
          <section>
            <h2>Skills</h2>
            <dl>
              <dt>Design</dt><dd>Figma, Adobe Suite, Blender, Procreate</dd>
              <dt>Game Dev</dt><dd>Unity (C#), Unreal Engine (C++)</dd>
              <dt>Web Dev (Basic)</dt><dd>React, Next.js, Java, Spring Boot, SQL/NoSQL, Git</dd>
            </dl>
          </section>
          <section>
            <h2>Languages</h2>
            <dl>
              <dt>한국어</dt><dd>Native</dd>
              <dt>영어</dt><dd>Intermediate (B2)</dd>
              <dt>독일어</dt><dd>Intermediate (B2)</dd>
            </dl>
          </section>
        </div>
      </article>
    </PortfolioFrame>
  )
}

"use client"

import { useEffect, useRef, useState, type PointerEvent } from "react"
import { FileText, X, ZoomIn, ZoomOut } from "lucide-react"
import styles from "./folio.module.css"
import captions from "./captions.json"

const filters = ["All", "Product", "Game"] as const
type Project = {
  id: string
  title: string
  description: string
}
type Product = Project & { group: "Product"; first: number; last: number }
type Game = Project & { group: "Game"; rolePage: number; play?: string }

const works: (Product | Game)[] = [
  { id: "mureung", title: "무릉도원", group: "Product", description: "빠르고 간편하게\n우리 동네 나눔 플랫폼", first: 4, last: 14 },
  { id: "hatch", title: "Hatch", group: "Product", description: "캐릭터 도감을 채우는\n가챠 플래너", first: 15, last: 24 },
  { id: "superposition", title: "Super Position", group: "Game", rolePage: 25, description: "SF 탐색 액션 게임" },
  { id: "gobbovr", title: "Gobbo VR", group: "Game", rolePage: 26, description: "VR 판타지 어드벤처" },
  { id: "rambuz", title: "RAMBUZ", group: "Game", rolePage: 27, description: "3D 레이싱 액션 게임", play: "https://lulujuga.itch.io/rambuz" },
]

function Hero() {
  const last = useRef(0)
  function ripple(e: PointerEvent<HTMLElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (e.type === "pointermove" && (e.pointerType === "touch" || e.timeStamp - last.current < 100)) return
    const layer = e.currentTarget.querySelector<HTMLElement>("[data-ripples]")
    if (!layer) return
    last.current = e.timeStamp
    const box = layer.getBoundingClientRect()
    const wave = document.createElement("span")
    wave.style.left = e.clientX - box.left + "px"
    wave.style.top = e.clientY - box.top + "px"
    layer.appendChild(wave)
    wave.animate([
      { transform: "translate(-50%, -50%) scale(.05)", opacity: .9 },
      { transform: "translate(-50%, -50%) scale(1)", opacity: 0 },
    ], { duration: 1100, easing: "cubic-bezier(.15,.55,.4,1)" }).finished.then(() => wave.remove())
  }
  return (
    <section className={styles.hero} onPointerMove={ripple} onPointerDown={ripple}>
      <div className={styles.touch} aria-hidden>
        <img src="/folio/touch.webp" alt="" width="1623" height="913" fetchPriority="high" />
      </div>
      <div className={styles.ripples} data-ripples="" aria-hidden />
      <div className={styles.heroText}>
        <p className={styles.role}>Product Designer</p>
        <h1>Jihee Jeon</h1>
        <p className={styles.intro}>게임과 모바일 앱을 기획하고,<br /> 디자인하고, 직접 구현합니다.</p>
      </div>
    </section>
  )
}

function Viewer({ project, dismiss }: { project: Product | Game, dismiss: () => void }) {
  const modal = useRef<HTMLDialogElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const [zoom, setZoom] = useState(false)
  const pages = project.group === "Game"
    ? [project.rolePage]
    : Array.from({ length: project.last - project.first + 1 }, (_, i) => project.first + i)

  useEffect(() => {
    const element = modal.current!
    const prior = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    element.showModal()
    return () => {
      document.documentElement.style.overflow = prior
      element.close()
    }
  }, [])

  function move(index: number) {
    const container = scroller.current!
    const target = container.children[index] as HTMLElement | undefined
    if (target) container.scrollTo(0, target.offsetTop)
  }

  function track() {
    const el = scroller.current!
    // Narrow screens can display multiple slides. Count from the leading slide.
    const firstHeight = el.firstElementChild?.clientHeight || el.clientHeight
    const line = el.scrollTop + Math.min(firstHeight, el.clientHeight) / 2
    let current = 0
    for (const item of Array.from(el.children) as HTMLElement[]) {
      if (item.offsetTop > line) break
      current++
    }
    setPage(Math.max(0, current - 1))
  }

  function resize() {
    setZoom(!zoom)
    requestAnimationFrame(() => move(page))
  }

  return (
    <dialog className={styles.viewer} ref={modal} aria-label={project.title + " 프로젝트"} onCancel={dismiss}
      onKeyDown={event => {
        if (pages.length > 1 && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
          event.preventDefault()
          move(page + (event.key === "ArrowRight" ? 1 : -1))
        }
      }}>
      <div className={styles.toolbar}>
        <strong>{project.title}</strong>
        {pages.length > 1 && <div className={styles.pager}>
          <button disabled={!page} onClick={() => move(page - 1)}>이전</button>
          <span>{page + 1} / {pages.length}</span>
          <button disabled={page === pages.length - 1} onClick={() => move(page + 1)}>다음</button>
        </div>}
        <button aria-label={zoom ? "축소" : "확대"} aria-pressed={zoom} onClick={resize}>
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <button onClick={dismiss} aria-label="닫기"><X /></button>
      </div>
      <div className={styles.reader} ref={scroller} onScroll={pages.length > 1 ? track : undefined}
        tabIndex={0} data-zoom={zoom} data-group={project.group} onDoubleClick={resize}>
        {project.group === "Game" ? (
          <div className={styles.roleSheet}>
            <div className={styles.roleText}>
              <img src={"/folio/work/" + project.rolePage + ".webp"}
                alt={captions[String(project.rolePage) as keyof typeof captions]} width="2016" height="1134" />
            </div>
            <div className={styles.roleImages} aria-hidden>
              <img src={"/folio/work/" + project.rolePage + ".webp"} alt="" width="2016" height="1134" />
            </div>
          </div>
        ) : pages.map((num, index) => (
          <img key={num} src={"/folio/work/" + num + ".webp"} alt={captions[String(num) as keyof typeof captions]}
            width="2016" height="1134" loading={index === 0 ? "eager" : "lazy"} />
        ))}
      </div>
      {project.group === "Game" && (
        <div className={styles.pdfBar}>
          <a href={"/pdfs/" + project.id + ".pdf"} type="application/pdf">
            <FileText size={18} aria-hidden />전체 프로젝트 PDF 보기
          </a>
        </div>
      )}
    </dialog>
  )
}

export function Portfolio() {
  const [filter, setFilter] = useState<typeof filters[number]>("All")
  const [active, setActive] = useState<Product | Game | null>(null)
  const visible = works.filter(item => filter === "All" || item.group === filter)
  return (
    <>
      <Hero />
      <section className={styles.work} aria-labelledby="work-title">
        <div className={styles.bar}>
          <h2 id="work-title">Selected Work</h2>
          <div className={styles.filters} role="group" aria-label="프로젝트 분야">
            {filters.map(item => <button key={item} aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</button>)}
          </div>
        </div>
        <div className={styles.grid}>
          {visible.map(project => project.group === "Game" ? (
            <div key={project.id} className={styles.tile} data-group="Game">
              <button type="button" className={styles.gameButton} aria-haspopup="dialog"
                onClick={() => setActive(project)}>
                <span className={styles.art}>
                  <img alt="" src={"/folio/" + project.id + ".webp"} loading="lazy" />
                </span>
                <span className={styles.gameCaption}>
                  <strong>{project.title}</strong><span>{project.description}</span>
                </span>
              </button>
              {project.play && <a className={styles.play} href={project.play}
                target="_blank" rel="noopener noreferrer" aria-label="RAMBUZ itch.io (새 탭)">itch.io</a>}
            </div>
          ) : (
            <button key={project.id} type="button" className={styles.tile}
              data-id={project.id} data-group={project.group} aria-haspopup="dialog"
              onClick={() => setActive(project)}>
              <span className={styles.art}>
                <img alt="" src={"/folio/" + project.id + ".webp"} loading="eager" />
                <span className={styles.cardText}>
                  <strong>{project.title}</strong><span>{project.description}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>
      {active && <Viewer project={active} dismiss={() => setActive(null)} />}
    </>
  )
}

import {
  ArrowUpRight,
  Blocks,
  BookOpenText,
  NotebookPen,
  ScanText,
  type LucideIcon,
} from 'lucide-react'
import './App.css'

type ApplicationDestination = {
  name: string
  label: string
  href: string
  tone: 'timu' | 'biji' | 'ui' | 'ocr-dashboard'
  icon: LucideIcon
}

const destinations: ApplicationDestination[] = [
  {
    name: 'Timu',
    label: '题目',
    href: '/timu/',
    tone: 'timu',
    icon: BookOpenText,
  },
  {
    name: 'Biji',
    label: '笔记',
    href: '/biji/',
    tone: 'biji',
    icon: NotebookPen,
  },
  {
    name: 'UI',
    label: '组件',
    href: 'https://jiaowenjun.github.io/weimo-ui/',
    tone: 'ui',
    icon: Blocks,
  },
  {
    name: 'OCR Dashboard',
    label: '图片控制台',
    href: '/ocr-dashboard/',
    tone: 'ocr-dashboard',
    icon: ScanText,
  },
]

function ApplicationLink({ destination }: { destination: ApplicationDestination }) {
  const Icon = destination.icon

  return (
    <a
      className={`application-link application-link--${destination.tone}`}
      href={destination.href}
    >
      <span className="application-link__icon" aria-hidden="true">
        <Icon strokeWidth={1.8} />
      </span>
      <span className="application-link__identity">
        <strong>{destination.name}</strong>
        <span>{destination.label}</span>
      </span>
      <code>{destination.href}</code>
      <ArrowUpRight
        className="application-link__arrow"
        aria-hidden="true"
        strokeWidth={1.8}
      />
    </a>
  )
}

function App() {
  return (
    <div className="home-shell">
      <main className="home-main">
        <header className="home-heading">
          <h1>Weimo</h1>
          <p>Workspace</p>
        </header>

        <nav className="application-list" aria-label="Weimo applications">
          {destinations.map((destination) => (
            <ApplicationLink key={destination.href} destination={destination} />
          ))}
        </nav>
      </main>

      <footer className="home-footer">
        <span>weimo.ink</span>
        <span>v{__WEIMO_VERSION__}</span>
      </footer>
    </div>
  )
}

export default App

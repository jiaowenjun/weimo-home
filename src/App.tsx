import {
  ArrowUpRight,
  Blocks,
  BookOpenText,
  NotebookPen,
  ScanText,
  type LucideIcon,
} from 'lucide-react'
import { FrostedLabel } from 'weimo-ui-core/components/frosted-label'
import {
  getFrostedSurfaceClassName,
  useFrostedSurfaceBackgroundToneRef,
} from 'weimo-ui-core/components/frosted-surface'
import { getIconButtonClassName } from 'weimo-ui-core/components/icon-button-model'
import 'weimo-ui-core/styles/icon-button.css'
import { MiniSiteTemplate } from 'weimo-ui-template/components/mini-site-template'
import { GitHubIcon } from './GitHubIcon'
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

function GitHubLink() {
  const { backgroundStyle, backgroundTone, setElementRef } =
    useFrostedSurfaceBackgroundToneRef<HTMLAnchorElement>(true)

  return (
    <a
      ref={setElementRef}
      className={getFrostedSurfaceClassName(
        getIconButtonClassName('glass'),
        'frosted-surface--bordered',
      )}
      data-background-tone={backgroundTone ?? undefined}
      style={backgroundStyle}
      href="https://github.com/jiaowenjun/weimo-home"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="在新标签页打开 weimo-home 的 GitHub 仓库"
      title="weimo-home · GitHub"
    >
      <GitHubIcon />
    </a>
  )
}

function App() {
  return (
    <MiniSiteTemplate
      siteName="维摩客"
      topBarLeading={
        <FrostedLabel className="home-brand" size="lg">
          <span className="home-brand__mark" aria-hidden="true" />
          维摩客
        </FrostedLabel>
      }
      topBarActions={<GitHubLink />}
      headline="宽大，雅静，尊严"
      subheadline="AI时代，需要不让人感官过载的软件"
      contentClassName="home-content"
    >
      <nav className="application-list" aria-label="维摩客应用">
        {destinations.map((destination) => (
          <ApplicationLink key={destination.href} destination={destination} />
        ))}
      </nav>

      <footer className="home-footer">
        <span>weimo.ink</span>
        <span>v{__WEIMO_VERSION__}</span>
      </footer>
    </MiniSiteTemplate>
  )
}

export default App

import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import {
  getFrostedSurfaceClassName,
  useFrostedSurfaceBackgroundToneRef,
} from 'weimo-ui-core/components/frosted-surface'
import { getIconButtonClassName } from 'weimo-ui-core/components/icon-button-model'
import 'weimo-ui-core/styles/icon-button.css'
import 'weimo-ui-core/styles/tokens.css'
import { MiniSite, type ThemeMode } from '@/components/weimo/mini-site'
import { GitHubIcon } from './GitHubIcon'
import './App.css'

type ApplicationDestination = {
  label: string
  href: string
  icon: 'douban' | 'kxzd-dataset'
}

const destinations: ApplicationDestination[] = [
  {
    label: '微墨·豆瓣',
    href: 'https://weimo.ink/douban',
    icon: 'douban',
  },
  {
    label: '康熙字典版面数据集',
    href: 'https://weimo.ink/kxzd-dataset',
    icon: 'kxzd-dataset',
  },
]

function ApplicationLink({ destination }: { destination: ApplicationDestination }) {
  return (
    <a className="application-link" href={destination.href}>
      <span
        className={`application-link__icon application-link__icon--${destination.icon}`}
        aria-hidden="true"
      />
      <strong className="application-link__title">{destination.label}</strong>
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
  const [theme, setTheme] = useState<ThemeMode>('system')

  // MiniSite scopes its theme to the page. Keep the startup background and
  // the host's dark-mode artwork in sync when the system preference changes.
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const sync = () => {
      document.documentElement.classList.toggle(
        'dark',
        theme === 'system' ? query.matches : theme === 'dark',
      )
    }
    sync()
    if (theme !== 'system') return
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [theme])

  return (
    <MiniSite
      theme={theme}
      onThemeChange={setTheme}
      siteName="维摩客"
      topBarLeading={
        <span className="home-brand">
          <span className="home-brand__mark" aria-hidden="true" />
          维摩客
        </span>
      }
      topBarActions={<GitHubLink />}
      headline="宽大，雅静，尊严"
      subheadline="维摩客，让 App 不再感官过载。"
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
    </MiniSite>
  )
}

export default App

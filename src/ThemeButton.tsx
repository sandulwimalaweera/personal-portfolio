import { useEffect, useState } from 'react'
import { Icon } from './Icon'

export function ThemeButton() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'dark')
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    const color = getComputedStyle(root).getPropertyValue('--canvas').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('portfolio-theme', next) } catch { /* Theme still works without storage. */ }
  }

  return <button type="button" onClick={toggleTheme} aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'} title="Toggle theme"><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
}

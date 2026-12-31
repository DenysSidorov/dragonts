'use client'
import { Moon, Sun } from 'lucide-react'
import { useLayoutEffect } from 'react'
import { restoreTheme, setTheme, useTheme } from '@/lib/theme'
import { button } from './ui/button'

export function ThemeToggle({ t }: { t: { toDark: string; toLight: string } }) {
  const theme = useTheme()
  useLayoutEffect(restoreTheme, [])
  const dark = theme === 'dark'
  const label = dark ? t.toLight : t.toDark
  return (
    <button className={`${button('ghost')} w-9 px-0!`} aria-label={label} title={label} onClick={() => setTheme(dark ? 'light' : 'dark')}>
      {theme && (dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />)}
    </button>
  )
}

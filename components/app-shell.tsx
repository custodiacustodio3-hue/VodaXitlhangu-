'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ArrowLeft, Home, Gamepad2, Users, Bot, ShieldCheck, Settings } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/', icon: Home, key: 'nav.home' },
  { href: '/scanner', icon: ShieldCheck, key: 'nav.scanner' },
  { href: '/jogo', icon: Gamepad2, key: 'nav.game' },
  { href: '/comunidade', icon: Users, key: 'nav.community' },
  { href: '/assistente', icon: Bot, key: 'nav.assistant' },
]

export function AppShell({
  children,
  title,
  showBack,
}: {
  children: React.ReactNode
  title?: string
  showBack?: boolean
}) {
  const pathname = usePathname()
  const router = useRouter()
  const { t } = useI18n()

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-background shadow-xl md:my-4 md:min-h-[calc(100dvh-2rem)] md:rounded-3xl md:border">
      {title && (
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b bg-background/80 px-4 py-3 backdrop-blur md:rounded-t-3xl">
          {showBack ? (
            <button
              type="button"
              onClick={() => router.back()}
              aria-label={t('common.back')}
              className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <ArrowLeft className="size-5" />
            </button>
          ) : (
            <div className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
              <ShieldCheck className="size-5" />
            </div>
          )}
          <h1 className="flex-1 truncate text-base font-semibold text-balance">{title}</h1>
          <Link
            href="/definicoes"
            aria-label={t('settings.title')}
            className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Settings className="size-5" />
          </Link>
        </header>
      )}

      <main className="flex-1 overflow-y-auto pb-24">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-md border-t bg-background/90 backdrop-blur md:sticky md:rounded-b-3xl">
        <ul className="flex items-stretch justify-around px-1 py-1.5">
          {NAV.map(({ href, icon: Icon, key }) => {
            const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
            return (
              <li key={href} className="flex-1">
                <Link
                  href={href}
                  className={cn(
                    'flex flex-col items-center gap-1 rounded-xl px-1 py-1.5 text-[11px] font-medium transition-colors',
                    active ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-9 place-items-center rounded-xl transition-colors',
                      active && 'bg-primary/10',
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="truncate">{t(key)}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

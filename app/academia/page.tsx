'use client'

import { useState } from 'react'
import { Play, Check, ShieldCheck, Wallet, PiggyBank, Clock } from 'lucide-react'
import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { useI18n } from '@/lib/i18n'
import { useAppState } from '@/lib/store'
import { VIDEOS, type VideoCategory } from '@/lib/content'
import { cn } from '@/lib/utils'

const CATS: { id: VideoCategory; key: string; icon: typeof ShieldCheck }[] = [
  { id: 'security', key: 'academia.cat.security', icon: ShieldCheck },
  { id: 'payments', key: 'academia.cat.payments', icon: Wallet },
  { id: 'management', key: 'academia.cat.management', icon: PiggyBank },
]

export default function AcademiaPage() {
  const { t, lang } = useI18n()
  const { watched, markWatched, addKnowledge, addPoints } = useAppState()
  const [active, setActive] = useState<VideoCategory>('security')

  const videos = VIDEOS.filter((v) => v.category === active)

  function watch(id: string) {
    if (watched.includes(id)) return
    markWatched(id)
    addKnowledge(3)
    addPoints(15)
  }

  return (
    <AppShell title={t('academia.title')} showBack>
      <div className="space-y-5 px-5 py-5">
        <p className="text-sm text-muted-foreground text-pretty">{t('academia.subtitle')}</p>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATS.map(({ id, key, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActive(id)}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors',
                active === id
                  ? 'border-transparent bg-primary text-primary-foreground'
                  : 'bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              <Icon className="size-4" />
              {t(key)}
            </button>
          ))}
        </div>

        {/* Video list */}
        <div className="space-y-3">
          {videos.map((v) => {
            const done = watched.includes(v.id)
            return (
              <Card key={v.id} className="flex-row items-center gap-3 p-3">
                <button
                  type="button"
                  onClick={() => watch(v.id)}
                  aria-label={t('academia.watch')}
                  className={cn(
                    'grid size-14 shrink-0 place-items-center rounded-xl transition-colors',
                    done ? 'bg-success/15 text-success' : 'bg-primary/10 text-primary hover:bg-primary/20',
                  )}
                >
                  {done ? <Check className="size-6" /> : <Play className="size-6 fill-current" />}
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-snug text-balance">{v.title[lang]}</p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" />
                      {v.minutes} {t('academia.min')}
                    </span>
                    {done && <span className="font-medium text-success">{t('academia.watched')}</span>}
                  </div>
                </div>
                {!done && (
                  <button
                    type="button"
                    onClick={() => watch(v.id)}
                    className="shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                  >
                    {t('academia.markWatched')}
                  </button>
                )}
              </Card>
            )
          })}
        </div>
      </div>
    </AppShell>
  )
}

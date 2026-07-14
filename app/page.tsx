'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  ShieldCheck,
  GraduationCap,
  Wallet,
  Gamepad2,
  Check,
  ChevronRight,
  Award,
  Flame,
  BookOpen,
} from 'lucide-react'
import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { useI18n } from '@/lib/i18n'
import { useAppState } from '@/lib/store'
import { cn } from '@/lib/utils'

export default function HomePage() {
  const { t } = useI18n()
  const { knowledge, points, level, badges, missions, toggleMission } = useAppState()

  const primaryActions = [
    { href: '/scanner', label: t('home.cta.protect'), icon: ShieldCheck, filled: true },
    { href: '/academia', label: t('home.cta.learn'), icon: GraduationCap, filled: false },
    { href: '/pagamentos', label: t('home.cta.pay'), icon: Wallet, filled: true },
    { href: '/jogo', label: t('home.cta.play'), icon: Gamepad2, filled: false },
  ]

  const missionList = [
    { id: 'phishing', label: t('dash.mission.phishing') },
    { id: 'budget', label: t('dash.mission.budget') },
    { id: 'fake', label: t('dash.mission.fake') },
  ]

  return (
    <AppShell>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary px-5 pb-8 pt-6 text-primary-foreground">
        <div className="relative z-10 flex items-center gap-2 text-sm/none opacity-90">
          <ShieldCheck className="size-4" />
          <span className="font-medium">VodaXitlhangu</span>
        </div>
        <div className="relative z-10 mt-4 flex items-center gap-4">
          <div className="flex-1">
            <p className="text-sm opacity-90">{t('home.greeting')}</p>
            <h2 className="mt-1 text-xl font-bold text-balance">{t('home.welcome')}</h2>
            <p className="mt-2 text-sm leading-relaxed opacity-90 text-pretty">{t('app.slogan')}</p>
          </div>
          <Image
            src="/shield-hero.png"
            alt=""
            width={120}
            height={120}
            priority
            className="size-28 shrink-0 object-contain drop-shadow-lg"
          />
        </div>
        <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-primary-foreground/10" />
        <div className="pointer-events-none absolute -bottom-16 -left-8 size-40 rounded-full bg-primary-foreground/10" />
      </section>

      <div className="space-y-6 px-5 py-6">
        {/* Primary actions */}
        <section className="grid grid-cols-2 gap-3">
          {primaryActions.map(({ href, label, icon: Icon, filled }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col gap-3 rounded-2xl border p-4 transition-transform active:scale-[0.98]',
                filled
                  ? 'border-transparent bg-primary text-primary-foreground'
                  : 'bg-card text-card-foreground hover:border-primary/40',
              )}
            >
              <span
                className={cn(
                  'grid size-10 place-items-center rounded-xl',
                  filled ? 'bg-primary-foreground/15' : 'bg-primary/10 text-primary',
                )}
              >
                <Icon className="size-5" />
              </span>
              <span className="text-sm font-semibold leading-snug text-balance">{label}</span>
            </Link>
          ))}
        </section>

        {/* Protection status */}
        <Card className="gap-0 border-success/30 bg-success/5 p-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-success/15 text-success">
              <ShieldCheck className="size-5" />
            </span>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">{t('dash.protection')}</p>
              <p className="font-semibold text-success">{t('dash.protection.active')}</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2 text-sm">
            {[t('dash.protection.numberSafe'), t('dash.protection.noThreats'), t('dash.protection.accountSafe')].map(
              (item) => (
                <div key={item} className="flex items-center gap-2 text-foreground">
                  <Check className="size-4 text-success" />
                  <span>{item}</span>
                </div>
              ),
            )}
          </div>
        </Card>

        {/* Knowledge + stats */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">{t('dash.knowledge')}</p>
              <p className="text-2xl font-bold text-primary">{knowledge}%</p>
            </div>
            <div className="flex gap-4 text-center">
              <div>
                <div className="flex items-center gap-1 text-lg font-bold">
                  <Flame className="size-4 text-primary" />
                  {points}
                </div>
                <p className="text-[11px] text-muted-foreground">{t('dash.points')}</p>
              </div>
              <div>
                <div className="flex items-center gap-1 text-lg font-bold">
                  <Award className="size-4 text-primary" />
                  {level}
                </div>
                <p className="text-[11px] text-muted-foreground">{t('dash.level')}</p>
              </div>
            </div>
          </div>
          <Progress value={knowledge} className="mt-3" />
          <p className="mt-2 text-xs text-muted-foreground">{t('dash.knowledge.based')}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {badges.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary"
              >
                <Award className="size-3" />
                {b}
              </span>
            ))}
          </div>
        </Card>

        {/* Daily missions */}
        <section>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <BookOpen className="size-4 text-primary" />
            {t('dash.missions')}
          </h3>
          <Card className="gap-0 divide-y p-0">
            {missionList.map(({ id, label }) => {
              const done = missions[id]
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleMission(id)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/50"
                >
                  <span
                    className={cn(
                      'grid size-6 shrink-0 place-items-center rounded-full border transition-colors',
                      done ? 'border-success bg-success text-success-foreground' : 'border-muted-foreground/40',
                    )}
                  >
                    {done && <Check className="size-4" />}
                  </span>
                  <span className={cn('flex-1 text-sm', done && 'text-muted-foreground line-through')}>{label}</span>
                </button>
              )
            })}
          </Card>
        </section>

        {/* Explore */}
        <section>
          <h3 className="mb-3 text-sm font-semibold">{t('home.explore')}</h3>
          <div className="space-y-2">
            {[
              { href: '/academia', label: t('academia.title'), icon: GraduationCap },
              { href: '/pagamentos', label: t('payments.title'), icon: Wallet },
              { href: '/assistente', label: t('assistant.title'), icon: BookOpen },
            ].map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 rounded-2xl border bg-card p-3.5 text-card-foreground transition-colors hover:border-primary/40"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-4" />
                </span>
                <span className="flex-1 text-sm font-medium">{label}</span>
                <ChevronRight className="size-4 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}

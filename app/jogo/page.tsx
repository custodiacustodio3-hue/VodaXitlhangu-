'use client'

import { useState } from 'react'
import { Wallet, RotateCcw, Trophy, ArrowRight, CircleCheck, CircleAlert, CircleX } from 'lucide-react'
import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useI18n } from '@/lib/i18n'
import { useAppState } from '@/lib/store'
import { SCENARIOS, type Choice } from '@/lib/content'
import { cn } from '@/lib/utils'

const RESULT_UI = {
  bad: { icon: CircleX, color: 'text-danger', bg: 'bg-danger/10', ring: 'border-danger/40', key: 'game.result.bad' },
  mid: {
    icon: CircleAlert,
    color: 'text-warning',
    bg: 'bg-warning/10',
    ring: 'border-warning/40',
    key: 'game.result.mid',
  },
  good: {
    icon: CircleCheck,
    color: 'text-success',
    bg: 'bg-success/10',
    ring: 'border-success/40',
    key: 'game.result.good',
  },
} as const

export default function JogoPage() {
  const { t, lang } = useI18n()
  const { addPoints, addKnowledge, addBadge } = useAppState()
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<Choice | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const scenario = SCENARIOS[index]
  const maxScore = SCENARIOS.reduce((sum, s) => sum + Math.max(...s.choices.map((c) => c.points)), 0)

  function choose(choice: Choice) {
    if (selected) return
    setSelected(choice)
    setScore((s) => s + choice.points)
    addPoints(choice.points)
  }

  function next() {
    if (index + 1 >= SCENARIOS.length) {
      setFinished(true)
      addKnowledge(5)
      if (score >= maxScore * 0.7) addBadge('Mestre da Carteira')
      return
    }
    setIndex((i) => i + 1)
    setSelected(null)
  }

  function restart() {
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const passed = score >= maxScore * 0.7
    return (
      <AppShell title={t('game.title')} showBack>
        <div className="flex flex-col items-center px-5 py-10 text-center">
          <span
            className={cn(
              'grid size-24 place-items-center rounded-3xl',
              passed ? 'bg-success/15 text-success' : 'bg-primary/10 text-primary',
            )}
          >
            <Trophy className="size-12" />
          </span>
          <h2 className="mt-5 text-xl font-bold">{t('game.complete')}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t('game.earned')} <span className="font-bold text-primary">{score}</span> {t('game.of')} {maxScore}{' '}
            {t('game.points')}
          </p>
          <div className="mt-6 w-full max-w-xs">
            <Progress value={(score / maxScore) * 100} />
          </div>
          <Button onClick={restart} size="lg" className="mt-8">
            <RotateCcw className="size-4" />
            {t('game.restart')}
          </Button>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell title={t('game.title')} showBack>
      <div className="space-y-5 px-5 py-5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {t('game.scenario')} {index + 1}/{SCENARIOS.length}
          </span>
          <span className="flex items-center gap-1 font-semibold text-primary">
            <Trophy className="size-3.5" />
            {score} {t('game.points')}
          </span>
        </div>
        <Progress value={((index + (selected ? 1 : 0)) / SCENARIOS.length) * 100} />

        <Card className="gap-4 border-primary/20 bg-primary/5 p-5">
          <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <Wallet className="size-6" />
          </span>
          <p className="text-base font-semibold leading-relaxed text-balance">{scenario.prompt[lang]}</p>
          <p className="text-xs font-medium text-muted-foreground">{t('game.choose')}</p>
        </Card>

        <div className="space-y-2.5">
          {scenario.choices.map((choice, i) => {
            const isSelected = selected === choice
            const showState = selected !== null
            const ru = RESULT_UI[choice.result]
            return (
              <button
                key={i}
                type="button"
                onClick={() => choose(choice)}
                disabled={showState}
                className={cn(
                  'flex w-full items-center gap-3 rounded-2xl border p-4 text-left text-sm transition-all disabled:cursor-default',
                  !showState && 'bg-card hover:border-primary/40 active:scale-[0.99]',
                  showState && isSelected && cn(ru.bg, ru.ring),
                  showState && !isSelected && 'opacity-50',
                )}
              >
                {showState && isSelected && <ru.icon className={cn('size-5 shrink-0', ru.color)} />}
                <span className="flex-1 font-medium">{choice.label[lang]}</span>
              </button>
            )
          })}
        </div>

        {selected && (
          <Card className={cn('gap-2 border p-4', RESULT_UI[selected.result].ring, RESULT_UI[selected.result].bg)}>
            <p className={cn('flex items-center gap-2 font-bold', RESULT_UI[selected.result].color)}>
              {t(RESULT_UI[selected.result].key)}
              <span className="text-xs font-medium">+{selected.points} {t('game.points')}</span>
            </p>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t('game.why')}</p>
            <p className="text-sm text-foreground">{selected.explanation[lang]}</p>
            <Button onClick={next} className="mt-2 w-full">
              {t('game.next')}
              <ArrowRight className="size-4" />
            </Button>
          </Card>
        )}
      </div>
    </AppShell>
  )
}

'use client'

import { useState } from 'react'
import { Zap, ShieldCheck, Smartphone, Globe, UserCheck, Coins, KeyRound, ReceiptText, Check } from 'lucide-react'
import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export default function PagamentosPage() {
  const { t } = useI18n()
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  const benefits = [
    { icon: Zap, title: t('payments.fast'), desc: t('payments.fast.desc') },
    { icon: ShieldCheck, title: t('payments.safe'), desc: t('payments.safe.desc') },
    { icon: Smartphone, title: t('payments.convenient'), desc: t('payments.convenient.desc') },
    { icon: Globe, title: t('payments.inclusive'), desc: t('payments.inclusive.desc') },
  ]

  const steps = [
    { icon: UserCheck, label: t('payments.step1') },
    { icon: Coins, label: t('payments.step2') },
    { icon: KeyRound, label: t('payments.step3') },
    { icon: ReceiptText, label: t('payments.step4') },
  ]

  function advance() {
    if (step + 1 >= steps.length) {
      setDone(true)
      return
    }
    setStep((s) => s + 1)
  }

  function reset() {
    setStep(0)
    setDone(false)
  }

  return (
    <AppShell title={t('payments.title')} showBack>
      <div className="space-y-6 px-5 py-5">
        <p className="text-sm font-semibold text-balance">{t('payments.subtitle')}</p>

        <div className="grid grid-cols-2 gap-3">
          {benefits.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="gap-2 p-4">
              <span className="grid size-10 place-items-center rounded-xl bg-success/15 text-success">
                <Icon className="size-5" />
              </span>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-xs leading-relaxed text-muted-foreground text-pretty">{desc}</p>
            </Card>
          ))}
        </div>

        {/* Simulator */}
        <Card className="gap-4 border-primary/20 bg-primary/5 p-5">
          <p className="text-sm font-semibold">{t('payments.simulator')}</p>

          <ol className="space-y-2.5">
            {steps.map(({ icon: Icon, label }, i) => {
              const complete = done || i < step
              const current = !done && i === step
              return (
                <li
                  key={i}
                  className={cn(
                    'flex items-center gap-3 rounded-xl border bg-background p-3 transition-all',
                    current && 'border-primary ring-1 ring-primary/30',
                    complete && 'border-success/40',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-9 shrink-0 place-items-center rounded-lg',
                      complete ? 'bg-success/15 text-success' : current ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                    )}
                  >
                    {complete ? <Check className="size-5" /> : <Icon className="size-5" />}
                  </span>
                  <span className={cn('text-sm font-medium', complete && 'text-success')}>{label}</span>
                </li>
              )
            })}
          </ol>

          {done ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 rounded-xl bg-success/10 p-3 text-sm font-medium text-success">
                <Check className="size-5" />
                {t('payments.done')}
              </div>
              <Button variant="outline" onClick={reset} className="w-full bg-background">
                {t('payments.start')}
              </Button>
            </div>
          ) : (
            <Button onClick={advance} className="w-full">
              {step === 0 ? t('payments.start') : t('payments.step' + (step + 1))}
            </Button>
          )}
        </Card>
      </div>
    </AppShell>
  )
}

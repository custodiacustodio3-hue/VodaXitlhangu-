'use client'

import { useState } from 'react'
import { ShieldCheck, ShieldAlert, ShieldX, Sparkles, Loader2, AlertTriangle, Flag } from 'lucide-react'
import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { useI18n } from '@/lib/i18n'
import { useAppState } from '@/lib/store'
import { cn } from '@/lib/utils'

type Verdict = 'safe' | 'warning' | 'danger'
type Result = { verdict: Verdict; riskScore: number; reasons: string[]; recommendation: string }

const EXAMPLES = [
  'Parabéns! Ganhou 20.000 MT na promoção M-Pesa. Envie o seu PIN para receber o prémio agora: bit.ly/premio-mz',
  'Ola, o teu pacote dos CTT esta retido. Paga 150 MT aqui para libertar: http://ctt-mz-entrega.info',
  'Confirmacao: transferiste 500 MT para Joao Sitoe. Saldo atual 1.240 MT. Obrigado por usar M-Pesa.',
]

const VERDICT_UI: Record<
  Verdict,
  { icon: typeof ShieldCheck; label: string; color: string; bg: string; ring: string }
> = {
  safe: {
    icon: ShieldCheck,
    label: 'scanner.result.safe',
    color: 'text-success',
    bg: 'bg-success/10',
    ring: 'border-success/40',
  },
  warning: {
    icon: ShieldAlert,
    label: 'scanner.result.warning',
    color: 'text-warning',
    bg: 'bg-warning/10',
    ring: 'border-warning/40',
  },
  danger: {
    icon: ShieldX,
    label: 'scanner.result.danger',
    color: 'text-danger',
    bg: 'bg-danger/10',
    ring: 'border-danger/40',
  },
}

export default function ScannerPage() {
  const { t, lang } = useI18n()
  const { addPoints, addReport } = useAppState()
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  const [reported, setReported] = useState(false)

  async function analyze() {
    if (!message.trim() || loading) return
    setLoading(true)
    setError(false)
    setResult(null)
    setReported(false)
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, lang }),
      })
      if (!res.ok) throw new Error('failed')
      const data = (await res.json()) as Result
      setResult(data)
      addPoints(5)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  function reportToCommunity() {
    if (!result) return
    addReport({
      number: 'Mensagem reportada',
      reason: result.reasons[0] ?? 'Mensagem suspeita',
      risk: result.verdict === 'danger' ? 'high' : result.verdict === 'warning' ? 'medium' : 'low',
    })
    setReported(true)
    addPoints(10)
  }

  const vu = result ? VERDICT_UI[result.verdict] : null

  return (
    <AppShell title={t('scanner.title')} showBack>
      <div className="space-y-5 px-5 py-5">
        <Card className="gap-3 border-primary/20 bg-primary/5 p-4">
          <div className="flex items-center gap-2 text-primary">
            <Sparkles className="size-4" />
            <span className="text-sm font-semibold">{t('scanner.subtitle')}</span>
          </div>
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t('scanner.placeholder')}
            rows={5}
            className="resize-none bg-background"
          />
          <Button onClick={analyze} disabled={loading || !message.trim()} size="lg" className="w-full">
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                {t('scanner.analyzing')}
              </>
            ) : (
              <>
                <Sparkles className="size-4" />
                {t('scanner.analyze')}
              </>
            )}
          </Button>
        </Card>

        {/* Examples */}
        <section>
          <p className="mb-2 text-xs font-medium text-muted-foreground">{t('scanner.examples')}</p>
          <div className="flex flex-col gap-2">
            {EXAMPLES.map((ex, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setMessage(ex)}
                className="line-clamp-2 rounded-xl border bg-card px-3 py-2 text-left text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                {ex}
              </button>
            ))}
          </div>
        </section>

        {error && (
          <Card className="flex-row items-center gap-3 border-danger/40 bg-danger/10 p-4 text-danger">
            <AlertTriangle className="size-5 shrink-0" />
            <p className="text-sm">{t('scanner.error')}</p>
          </Card>
        )}

        {result && vu && (
          <Card className={cn('gap-4 border p-4', vu.ring, vu.bg)}>
            <div className="flex items-center gap-3">
              <span className={cn('grid size-12 place-items-center rounded-2xl bg-background', vu.color)}>
                <vu.icon className="size-6" />
              </span>
              <div className="flex-1">
                <p className={cn('text-lg font-bold', vu.color)}>{t(vu.label)}</p>
                <p className="text-xs text-muted-foreground">{t('scanner.risk')}: {result.riskScore}/100</p>
              </div>
            </div>

            <Progress value={result.riskScore} className="bg-background" />

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t('scanner.reasons')}
              </p>
              <ul className="space-y-1.5">
                {result.reasons.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                    <span className={cn('mt-1.5 size-1.5 shrink-0 rounded-full', vu.color.replace('text-', 'bg-'))} />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-background p-3">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t('scanner.recommendation')}
              </p>
              <p className="text-sm text-foreground">{result.recommendation}</p>
            </div>

            {result.verdict !== 'safe' && (
              <Button
                variant="outline"
                onClick={reportToCommunity}
                disabled={reported}
                className="w-full bg-background"
              >
                <Flag className="size-4" />
                {reported ? t('community.thanks') : t('scanner.reportCommunity')}
              </Button>
            )}
          </Card>
        )}

        {!result && !error && !loading && (
          <p className="px-1 text-center text-xs text-muted-foreground">{t('scanner.empty')}</p>
        )}
      </div>
    </AppShell>
  )
}

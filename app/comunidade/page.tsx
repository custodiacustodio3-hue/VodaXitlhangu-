'use client'

import { useMemo, useState } from 'react'
import { Search, ShieldAlert, Users, Plus, Check } from 'lucide-react'
import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useI18n } from '@/lib/i18n'
import { useAppState, type RiskLevel } from '@/lib/store'
import { cn } from '@/lib/utils'

const RISK_UI: Record<RiskLevel, { color: string; bg: string; key: string }> = {
  high: { color: 'text-danger', bg: 'bg-danger/10', key: 'community.risk.high' },
  medium: { color: 'text-warning', bg: 'bg-warning/10', key: 'community.risk.medium' },
  low: { color: 'text-muted-foreground', bg: 'bg-muted', key: 'community.risk.low' },
}

export default function ComunidadePage() {
  const { t } = useI18n()
  const { reports, addReport, addPoints } = useAppState()
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [number, setNumber] = useState('')
  const [reason, setReason] = useState('')
  const [risk, setRisk] = useState<RiskLevel>('high')
  const [thanks, setThanks] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return reports
    return reports.filter((r) => r.number.toLowerCase().includes(q) || r.reason.toLowerCase().includes(q))
  }, [reports, query])

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!number.trim() || !reason.trim()) return
    addReport({ number: number.trim(), reason: reason.trim(), risk })
    addPoints(10)
    setNumber('')
    setReason('')
    setRisk('high')
    setShowForm(false)
    setThanks(true)
    setTimeout(() => setThanks(false), 2500)
  }

  return (
    <AppShell title={t('community.title')} showBack>
      <div className="space-y-5 px-5 py-5">
        <div className="flex items-start gap-3 rounded-2xl bg-primary/5 p-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Users className="size-5" />
          </span>
          <p className="text-sm text-muted-foreground text-pretty">{t('community.subtitle')}</p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('community.search')}
            className="pl-9"
          />
        </div>

        {thanks && (
          <div className="flex items-center gap-2 rounded-xl bg-success/10 p-3 text-sm font-medium text-success">
            <Check className="size-5" />
            {t('community.thanks')}
          </div>
        )}

        {/* Report form toggle */}
        {showForm ? (
          <Card className="gap-3 border-primary/20 p-4">
            <form onSubmit={submit} className="space-y-3">
              <Input value={number} onChange={(e) => setNumber(e.target.value)} placeholder={t('community.numberPlaceholder')} />
              <Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder={t('community.reasonPlaceholder')} />
              <div className="flex gap-2">
                {(['high', 'medium', 'low'] as RiskLevel[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRisk(r)}
                    className={cn(
                      'flex-1 rounded-lg border px-2 py-2 text-xs font-medium transition-colors',
                      risk === r ? cn(RISK_UI[r].bg, RISK_UI[r].color, 'border-current') : 'text-muted-foreground',
                    )}
                  >
                    {t(RISK_UI[r].key)}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1">
                  {t('common.back')}
                </Button>
                <Button type="submit" className="flex-1">
                  {t('community.submit')}
                </Button>
              </div>
            </form>
          </Card>
        ) : (
          <Button onClick={() => setShowForm(true)} className="w-full" size="lg">
            <Plus className="size-4" />
            {t('community.report')}
          </Button>
        )}

        {/* Alerts list */}
        <section>
          <h3 className="mb-3 text-sm font-semibold">{t('community.recent')}</h3>
          {filtered.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">{t('community.noResults')}</p>
          ) : (
            <div className="space-y-2.5">
              {filtered.map((r) => {
                const ru = RISK_UI[r.risk]
                return (
                  <Card key={r.id} className="flex-row items-center gap-3 p-3.5">
                    <span className={cn('grid size-10 shrink-0 place-items-center rounded-xl', ru.bg, ru.color)}>
                      <ShieldAlert className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-semibold">{r.number}</p>
                        <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-medium', ru.bg, ru.color)}>
                          {t(ru.key)}
                        </span>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">{r.reason}</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {t('community.reportedBy')} {r.reports} {t('community.users')}
                      </p>
                    </div>
                  </Card>
                )
              })}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  )
}

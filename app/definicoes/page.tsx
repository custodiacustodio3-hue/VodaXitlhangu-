'use client'

import { useTheme } from 'next-themes'
import {
  Globe,
  Moon,
  Sun,
  ShieldCheck,
  Bell,
  User,
  Info,
  ChevronRight,
} from 'lucide-react'
import { AppShell } from '@/components/app-shell'
import { Card } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { useI18n, type Lang } from '@/lib/i18n'
import { useAppState } from '@/lib/store'

export default function SettingsPage() {
  const { t, lang, setLang } = useI18n()
  const { theme, setTheme } = useTheme()
  const { name, notifications, setNotifications } = useAppState()

  const langs: { code: Lang; label: string }[] = [
    { code: 'pt', label: 'Português' },
    { code: 'ts', label: 'Xichangana' },
    { code: 'en', label: 'English' },
  ]

  return (
    <AppShell title={t('settings.title')}>
      <div className="space-y-6 px-5 py-6">
        {/* Profile */}
        <Card className="flex-row items-center gap-4 p-4">
          <span className="grid size-14 place-items-center rounded-full bg-primary/10 text-primary">
            <User className="size-6" />
          </span>
          <div className="flex-1">
            <p className="font-semibold">{name}</p>
            <p className="text-sm text-muted-foreground">+258 84 ••• ••42</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-[11px] font-medium text-success">
            <ShieldCheck className="size-3" />
            {t('settings.verified')}
          </span>
        </Card>

        {/* Language */}
        <section>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <Globe className="size-4 text-primary" />
            {t('settings.language')}
          </h3>
          <Card className="gap-0 divide-y p-0">
            {langs.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-muted/50"
              >
                <span className="flex-1 text-sm font-medium">{label}</span>
                <span
                  className={
                    lang === code
                      ? 'size-4 rounded-full border-4 border-primary'
                      : 'size-4 rounded-full border-2 border-muted-foreground/40'
                  }
                />
              </button>
            ))}
          </Card>
        </section>

        {/* Preferences */}
        <section>
          <h3 className="mb-3 text-sm font-semibold">{t('settings.preferences')}</h3>
          <Card className="gap-0 divide-y p-0">
            <div className="flex items-center gap-3 px-4 py-3.5">
              <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
                {theme === 'dark' ? <Moon className="size-4" /> : <Sun className="size-4" />}
              </span>
              <Label htmlFor="theme" className="flex-1 cursor-pointer text-sm font-medium">
                {t('settings.darkMode')}
              </Label>
              <Switch
                id="theme"
                checked={theme === 'dark'}
                onCheckedChange={(v) => setTheme(v ? 'dark' : 'light')}
              />
            </div>
            <div className="flex items-center gap-3 px-4 py-3.5">
              <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
                <Bell className="size-4" />
              </span>
              <Label htmlFor="notif" className="flex-1 cursor-pointer text-sm font-medium">
                {t('settings.notifications')}
              </Label>
              <Switch id="notif" checked={notifications} onCheckedChange={setNotifications} />
            </div>
          </Card>
        </section>

        {/* About */}
        <section>
          <h3 className="mb-3 text-sm font-semibold">{t('settings.about')}</h3>
          <Card className="gap-0 divide-y p-0">
            <div className="flex items-center gap-3 px-4 py-3.5">
              <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
                <Info className="size-4" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium">VodaXitlhangu</p>
                <p className="text-xs text-muted-foreground">{t('settings.version')} 1.0.0 · FINCKATHON</p>
              </div>
              <ChevronRight className="size-4 text-muted-foreground" />
            </div>
          </Card>
          <p className="mt-3 px-1 text-xs leading-relaxed text-muted-foreground text-pretty">
            {t('settings.disclaimer')}
          </p>
        </section>
      </div>
    </AppShell>
  )
}

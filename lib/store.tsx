'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type RiskLevel = 'high' | 'medium' | 'low'

export type Report = {
  id: string
  number: string
  reason: string
  reports: number
  risk: RiskLevel
}

const SEED_REPORTS: Report[] = [
  { id: '1', number: '84 512 7789', reason: 'Prémio falso e pedido de PIN', reports: 512, risk: 'high' },
  { id: '2', number: '87 233 1120', reason: 'Falsa promoção M-Pesa', reports: 350, risk: 'high' },
  { id: '3', number: '86 908 4471', reason: 'Link de phishing por SMS', reports: 214, risk: 'high' },
  { id: '4', number: '82 145 6690', reason: 'Pedido de transferência urgente', reports: 96, risk: 'medium' },
  { id: '5', number: '84 771 0032', reason: 'Chamada a pedir dados bancários', reports: 41, risk: 'medium' },
  { id: '6', number: '85 330 2218', reason: 'Mensagem suspeita, sob verificação', reports: 8, risk: 'low' },
]

type Mission = { id: string; done: boolean }

type AppState = {
  name: string
  notifications: boolean
  knowledge: number
  points: number
  level: number
  badges: string[]
  missions: Record<string, boolean>
  watched: string[]
  reports: Report[]
  setNotifications: (v: boolean) => void
  addPoints: (n: number) => void
  addKnowledge: (n: number) => void
  addBadge: (b: string) => void
  toggleMission: (id: string) => void
  markWatched: (id: string) => void
  addReport: (r: { number: string; reason: string; risk: RiskLevel }) => void
}

const AppStateContext = createContext<AppState | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [knowledge, setKnowledge] = useState(65)
  const [points, setPoints] = useState(1240)
  const [badges, setBadges] = useState<string[]>(['Iniciante Seguro', 'Poupador'])
  const [missions, setMissions] = useState<Record<string, boolean>>({
    phishing: false,
    budget: false,
    fake: false,
  })
  const [watched, setWatched] = useState<string[]>([])
  const [reports, setReports] = useState<Report[]>(SEED_REPORTS)
  const [notifications, setNotifications] = useState(true)
  const name = 'Amâncio Cossa'

  const level = Math.max(1, Math.floor(points / 500) + 1)

  const value = useMemo<AppState>(
    () => ({
      name,
      notifications,
      setNotifications,
      knowledge,
      points,
      level,
      badges,
      missions,
      watched,
      reports,
      addPoints: (n) => setPoints((p) => p + n),
      addKnowledge: (n) => setKnowledge((k) => Math.min(100, k + n)),
      addBadge: (b) => setBadges((prev) => (prev.includes(b) ? prev : [...prev, b])),
      toggleMission: (id) => setMissions((m) => ({ ...m, [id]: !m[id] })),
      markWatched: (id) => setWatched((w) => (w.includes(id) ? w : [...w, id])),
      addReport: ({ number, reason, risk }) =>
        setReports((prev) => [
          { id: crypto.randomUUID(), number, reason, reports: 1, risk },
          ...prev,
        ]),
    }),
    [knowledge, points, level, badges, missions, watched, reports, notifications, name],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider')
  return ctx
}

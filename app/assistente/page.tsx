'use client'

import { useMemo, useRef, useState, useEffect } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { Bot, Send, User, Loader2 } from 'lucide-react'
import { AppShell } from '@/components/app-shell'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export default function AssistentePage() {
  const { t, lang } = useI18n()
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  const transport = useMemo(
    () => new DefaultChatTransport({ api: '/api/chat', body: { lang } }),
    [lang],
  )

  const { messages, sendMessage, status } = useChat({ transport })
  const busy = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy])

  function submit(text: string) {
    const value = text.trim()
    if (!value || busy) return
    sendMessage({ text: value })
    setInput('')
  }

  const suggestions = [t('assistant.suggest1'), t('assistant.suggest2'), t('assistant.suggest3')]

  return (
    <AppShell title={t('assistant.title')} showBack>
      <div className="flex h-full flex-col">
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {/* Intro */}
          <div className="flex gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
              <Bot className="size-4" />
            </span>
            <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5 text-sm leading-relaxed">
              {t('assistant.intro')}
            </div>
          </div>

          {messages.map((m) => {
            const text = m.parts
              .map((p) => (p.type === 'text' ? p.text : ''))
              .join('')
            const isUser = m.role === 'user'
            return (
              <div key={m.id} className={cn('flex gap-2.5', isUser && 'flex-row-reverse')}>
                <span
                  className={cn(
                    'grid size-8 shrink-0 place-items-center rounded-full',
                    isUser ? 'bg-secondary text-secondary-foreground' : 'bg-primary text-primary-foreground',
                  )}
                >
                  {isUser ? <User className="size-4" /> : <Bot className="size-4" />}
                </span>
                <div
                  className={cn(
                    'max-w-[80%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                    isUser
                      ? 'rounded-tr-sm bg-primary text-primary-foreground'
                      : 'rounded-tl-sm bg-muted text-foreground',
                  )}
                >
                  {text || (busy ? <Loader2 className="size-4 animate-spin" /> : null)}
                </div>
              </div>
            )
          })}

          {busy && messages[messages.length - 1]?.role === 'user' && (
            <div className="flex gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <Bot className="size-4" />
              </span>
              <div className="rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5">
                <Loader2 className="size-4 animate-spin text-muted-foreground" />
              </div>
            </div>
          )}

          {/* Suggestions */}
          {messages.length === 0 && (
            <div className="flex flex-col gap-2 pt-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => submit(s)}
                  className="rounded-xl border bg-card px-3.5 py-2.5 text-left text-sm text-foreground transition-colors hover:border-primary/40"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            submit(input)
          }}
          className="sticky bottom-0 flex items-center gap-2 border-t bg-background/90 px-4 py-3 backdrop-blur"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
                e.preventDefault()
                submit(input)
              }
            }}
            placeholder={t('assistant.placeholder')}
            className="h-11 flex-1 rounded-full border bg-card px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <Button type="submit" size="icon" disabled={busy || !input.trim()} className="size-11 rounded-full">
            <Send className="size-4" />
            <span className="sr-only">{t('assistant.send')}</span>
          </Button>
        </form>
      </div>
    </AppShell>
  )
}

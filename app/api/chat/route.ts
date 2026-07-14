import { convertToModelMessages, streamText, type UIMessage } from 'ai'

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages, lang = 'pt' }: { messages: UIMessage[]; lang?: string } = await req.json()

  const langName = lang === 'en' ? 'English' : lang === 'ts' ? 'Xichangana' : 'Portuguese'

  const result = streamText({
    model: 'openai/gpt-5-mini',
    system: `You are the VodaXitlhangu Assistente, a friendly financial-education and digital-security assistant for people in Mozambique.
Your goals:
- Explain financial concepts simply (saving, budgeting, digital payments, M-Pesa/e-Mola).
- Teach how to avoid fraud and phishing. Never ask for or encourage sharing PINs, passwords or OTPs.
- Adapt your answers to beginners with different levels of digital literacy.
- Use everyday Mozambican examples and amounts in Meticais (MT).
Keep answers concise, warm and practical. Always reply in ${langName}.`,
    messages: await convertToModelMessages(messages),
  })

  return result.toUIMessageStreamResponse()
}

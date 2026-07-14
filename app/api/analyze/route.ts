import { generateObject } from 'ai'
import { z } from 'zod'

export const maxDuration = 30

const schema = z.object({
  verdict: z.enum(['safe', 'warning', 'danger']).describe('Overall risk verdict'),
  riskScore: z.number().min(0).max(100).describe('Risk score from 0 (safe) to 100 (definite fraud)'),
  reasons: z.array(z.string()).min(1).max(5).describe('Short reasons for the verdict, in Portuguese'),
  recommendation: z.string().describe('One clear safety recommendation for the user, in Portuguese'),
})

export async function POST(req: Request) {
  const { message, lang = 'pt' } = await req.json()

  if (!message || typeof message !== 'string' || !message.trim()) {
    return Response.json({ error: 'empty' }, { status: 400 })
  }

  const langName = lang === 'en' ? 'English' : lang === 'ts' ? 'Xichangana (fallback to Portuguese)' : 'Portuguese'

  try {
    const { object } = await generateObject({
      model: 'openai/gpt-5-mini',
      schema,
      system: `You are VodaXitlhangu AI Shield, a fraud-detection assistant for mobile money users in Mozambique (M-Pesa, e-Mola, bank SMS).
Analyze the user's suspicious message, SMS, or link and detect scams.
Common fraud signals: requests for PIN/password/OTP, fake prizes or lottery wins, urgency/pressure, suspicious or shortened links, impersonation of Vodacom/M-Pesa/banks, "send money to receive money", grammatical red flags, unknown numbers.
- verdict "danger" = clear fraud, "warning" = suspicious but not certain, "safe" = looks legitimate.
- Keep reasons short and concrete. Write reasons and recommendation in ${langName}.`,
      prompt: `Mensagem a analisar:\n"""\n${message}\n"""`,
    })

    return Response.json(object)
  } catch (err) {
    console.log('[v0] analyze error:', (err as Error).message)
    return Response.json({ error: 'failed' }, { status: 500 })
  }
}

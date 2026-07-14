export type VideoCategory = 'security' | 'payments' | 'management'

export type Video = {
  id: string
  category: VideoCategory
  title: Record<'pt' | 'en' | 'ts', string>
  minutes: number
}

export const VIDEOS: Video[] = [
  {
    id: 'v1',
    category: 'security',
    minutes: 3,
    title: { pt: 'O que é phishing?', en: 'What is phishing?', ts: 'I yini phishing?' },
  },
  {
    id: 'v2',
    category: 'security',
    minutes: 4,
    title: {
      pt: 'Como identificar mensagens falsas',
      en: 'How to identify fake messages',
      ts: 'Ku kuma marungula ya mavunwa',
    },
  },
  {
    id: 'v3',
    category: 'security',
    minutes: 5,
    title: {
      pt: 'Como proteger o PIN do M-Pesa',
      en: 'How to protect your M-Pesa PIN',
      ts: 'Ku sirhelela PIN ya M-Pesa',
    },
  },
  {
    id: 'v4',
    category: 'security',
    minutes: 4,
    title: { pt: 'Como evitar roubo de conta', en: 'How to avoid account theft', ts: 'Ku papalata ku yiviwa ka akhawunti' },
  },
  {
    id: 'v5',
    category: 'payments',
    minutes: 3,
    title: {
      pt: 'Como funcionam os pagamentos digitais',
      en: 'How digital payments work',
      ts: 'Tipagamento ta dijitali ti tirha njhani',
    },
  },
  {
    id: 'v6',
    category: 'payments',
    minutes: 4,
    title: {
      pt: 'Como enviar dinheiro com segurança',
      en: 'How to send money safely',
      ts: 'Ku rhumela mali hi ku sirheleleka',
    },
  },
  {
    id: 'v7',
    category: 'payments',
    minutes: 3,
    title: {
      pt: 'Confirmar o destinatário antes de transferir',
      en: 'Confirm the recipient before transferring',
      ts: 'Tiyisisa loyi u n\u2019wi rhumelaka',
    },
  },
  {
    id: 'v8',
    category: 'management',
    minutes: 5,
    title: { pt: 'Como criar um orçamento', en: 'How to create a budget', ts: 'Ku endla bajete' },
  },
  {
    id: 'v9',
    category: 'management',
    minutes: 4,
    title: { pt: 'Como poupar dinheiro', en: 'How to save money', ts: 'Ku hlayisa mali' },
  },
  {
    id: 'v10',
    category: 'management',
    minutes: 4,
    title: {
      pt: 'Como controlar despesas',
      en: 'How to control expenses',
      ts: 'Ku lawula tihakelo',
    },
  },
]

export type Choice = {
  label: Record<'pt' | 'en' | 'ts', string>
  result: 'bad' | 'mid' | 'good'
  explanation: Record<'pt' | 'en' | 'ts', string>
  points: number
}

export type Scenario = {
  id: string
  prompt: Record<'pt' | 'en' | 'ts', string>
  choices: Choice[]
}

export const SCENARIOS: Scenario[] = [
  {
    id: 's1',
    prompt: {
      pt: 'Recebeste 500 MT. O que vais fazer?',
      en: 'You received 500 MT. What will you do?',
      ts: 'U kumile 500 MT. U ta endla yini?',
    },
    choices: [
      {
        result: 'bad',
        points: 0,
        label: {
          pt: 'Gastar tudo em coisas não essenciais',
          en: 'Spend it all on non-essentials',
          ts: 'Tirhisa hinkwaswo eka swilo swo ka swi nga bohi',
        },
        explanation: {
          pt: 'Esta escolha pode deixar-te sem dinheiro para necessidades futuras.',
          en: 'This choice can leave you without money for future needs.',
          ts: 'Xiboho lexi xi nga ku siya u nga ri na mali ya swilaveko swa nkarhi lowu taka.',
        },
      },
      {
        result: 'mid',
        points: 10,
        label: {
          pt: 'Guardar 200 MT e gastar 300 MT',
          en: 'Save 200 MT and spend 300 MT',
          ts: 'Hlayisa 200 MT u tlhela u tirhisa 300 MT',
        },
        explanation: {
          pt: 'É positivo poupar, mas é importante criar um plano de gastos.',
          en: 'Saving is positive, but creating a spending plan matters.',
          ts: 'Ku hlayisa i swinene, kambe ku endla pulani ya ku tirhisa i swa nkoka.',
        },
      },
      {
        result: 'good',
        points: 20,
        label: {
          pt: 'Separar para necessidades, poupança e pequenos gastos',
          en: 'Split into needs, savings and small spending',
          ts: 'Avanyisa eka swilaveko, ku hlayisa ni ku tirhisa switsongo',
        },
        explanation: {
          pt: 'Esta opção cria equilíbrio financeiro e prepara-te para o futuro.',
          en: 'This option creates financial balance and prepares you for the future.',
          ts: 'Xiboho lexi xi endla ku ringana ka timali xi tlhela xi ku lunghekisela nkarhi lowu taka.',
        },
      },
    ],
  },
  {
    id: 's2',
    prompt: {
      pt: 'Recebeste um SMS: "Ganhou 20.000 MT! Envie o seu PIN para receber." O que fazes?',
      en: 'You got an SMS: "You won 20,000 MT! Send your PIN to receive." What do you do?',
      ts: 'U kumile SMS: "U hlulile 20.000 MT! Rhumela PIN ya wena." U endla yini?',
    },
    choices: [
      {
        result: 'bad',
        points: 0,
        label: { pt: 'Enviar o PIN rapidamente', en: 'Send the PIN quickly', ts: 'Rhumela PIN hi ku hatlisa' },
        explanation: {
          pt: 'Nunca partilhes o PIN. Isto é uma fraude comum de engenharia social.',
          en: 'Never share your PIN. This is a common social-engineering scam.',
          ts: 'U nga tshuki u avelana PIN. Lebyi i vukanganyisi byo tolovelaka.',
        },
      },
      {
        result: 'mid',
        points: 8,
        label: { pt: 'Ignorar a mensagem', en: 'Ignore the message', ts: 'Honisa rungula' },
        explanation: {
          pt: 'Ignorar é bom, mas denunciar protege também outras pessoas.',
          en: 'Ignoring is good, but reporting protects others too.',
          ts: 'Ku honisa i swinene, kambe ku vika swi sirhelela ni van\u2019wana.',
        },
      },
      {
        result: 'good',
        points: 20,
        label: {
          pt: 'Não partilhar dados e denunciar o número',
          en: 'Do not share data and report the number',
          ts: 'U nga avelani vuxokoxoko u tlhela u vika nomboro',
        },
        explanation: {
          pt: 'Perfeito! Não partilhaste dados e ajudaste a comunidade a ficar segura.',
          en: 'Perfect! You shared nothing and helped keep the community safe.',
          ts: 'Swinene! A wu avelanga vuxokoxoko u tlhela u pfuna vaaki ku sirheleleka.',
        },
      },
    ],
  },
  {
    id: 's3',
    prompt: {
      pt: 'Vais transferir 1.500 MT para pagar um serviço. Qual é o passo mais importante?',
      en: 'You will transfer 1,500 MT to pay for a service. What is the most important step?',
      ts: 'U ta rhumela 1.500 MT ku hakela vukorhokeri. I nhlamulo yihi ya nkoka?',
    },
    choices: [
      {
        result: 'bad',
        points: 0,
        label: {
          pt: 'Transferir rápido sem verificar',
          en: 'Transfer fast without checking',
          ts: 'Rhumela hi ku hatlisa u nga kambisisi',
        },
        explanation: {
          pt: 'Sem confirmar o destinatário podes enviar dinheiro para a pessoa errada.',
          en: 'Without confirming the recipient you may send money to the wrong person.',
          ts: 'U nga tiyisisanga loyi u n\u2019wi rhumelaka u nga rhumela mali eka munhu wo hoxeka.',
        },
      },
      {
        result: 'good',
        points: 20,
        label: {
          pt: 'Confirmar o destinatário e o valor antes de enviar',
          en: 'Confirm recipient and amount before sending',
          ts: 'Tiyisisa loyi u n\u2019wi rhumelaka ni ntsengo u nga si rhumela',
        },
        explanation: {
          pt: 'Certo! Confirmar destinatário e valor evita erros e fraudes.',
          en: 'Correct! Confirming recipient and amount avoids errors and fraud.',
          ts: 'Swi lulamile! Ku tiyisisa swi papalata swihoxo ni vukanganyisi.',
        },
      },
      {
        result: 'mid',
        points: 8,
        label: {
          pt: 'Pedir a um amigo para fazer por ti',
          en: 'Ask a friend to do it for you',
          ts: 'Kombela munghana ku ku endlela',
        },
        explanation: {
          pt: 'Melhor aprenderes a fazer sozinho e proteger os teus dados.',
          en: 'Better to learn to do it yourself and protect your data.',
          ts: 'Swa antswa ku dyondza u tiendlela u tlhela u sirhelela vuxokoxoko bya wena.',
        },
      },
    ],
  },
]

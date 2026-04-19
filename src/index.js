import express from 'express'
import 'dotenv/config'

const app = express()
app.use(express.json())

// Verificação do webhook (Meta exige GET na URL do webhook)
app.get('/webhook', (req, res) => {
  const mode      = req.query['hub.mode']
  const token     = req.query['hub.verify_token']
  const challenge = req.query['hub.challenge']

  if (mode === 'subscribe' && token === process.env.WEBHOOK_VERIFY_TOKEN) {
    console.log('Webhook verificado com sucesso')
    return res.status(200).send(challenge)
  }
  res.sendStatus(403)
})

// Recebe mensagens (POST)
app.post('/webhook', async (req, res) => {
  res.sendStatus(200) // responde imediatamente para a Meta não reenviar

  const entry = req.body?.entry?.[0]
  const change = entry?.changes?.[0]
  const value = change?.value

  // Ignorar notificações que não são mensagens
  if (!value?.messages) return

  const msg = value.messages[0]
  const telefone = msg.from
  const tipo = msg.type

  // Por enquanto só loga — handlers virão no Prompt 2
  console.log(`Mensagem de ${telefone}:`, JSON.stringify(msg, null, 2))
})

// Health check
app.get('/health', (_, res) => res.json({ ok: true, app: 'NOME_APP' }))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`NOME_APP bot rodando na porta ${PORT}`))

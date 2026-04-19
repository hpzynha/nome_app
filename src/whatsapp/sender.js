import axios from 'axios'
import 'dotenv/config'

const BASE_URL = `https://graph.facebook.com/v19.0/${process.env.WHATSAPP_PHONE_ID}/messages`

const headers = {
  Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
  'Content-Type': 'application/json',
}

export async function enviarTexto(telefone, texto) {
  await axios.post(
    BASE_URL,
    {
      messaging_product: 'whatsapp',
      to: telefone,
      type: 'text',
      text: { body: texto },
    },
    { headers }
  )
}

export async function enviarBotoes(telefone, texto, botoes) {
  await axios.post(
    BASE_URL,
    {
      messaging_product: 'whatsapp',
      to: telefone,
      type: 'interactive',
      interactive: {
        type: 'button',
        body: { text: texto },
        action: {
          buttons: botoes.map((b, i) => ({
            type: 'reply',
            reply: { id: `btn_${i}`, title: b },
          })),
        },
      },
    },
    { headers }
  )
}

export async function enviarLista(telefone, titulo, descricao, secoes) {
  await axios.post(
    BASE_URL,
    {
      messaging_product: 'whatsapp',
      to: telefone,
      type: 'interactive',
      interactive: {
        type: 'list',
        body: { text: descricao },
        action: {
          button: titulo,
          sections: secoes,
        },
      },
    },
    { headers }
  )
}

export async function marcarComoLida(messageId) {
  await axios.post(
    BASE_URL,
    {
      messaging_product: 'whatsapp',
      status: 'read',
      message_id: messageId,
    },
    { headers }
  )
}

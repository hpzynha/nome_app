export function extrairTexto(msg) {
  if (msg.type === 'text') return msg.text.body.trim().toLowerCase()
  if (msg.type === 'interactive') {
    if (msg.interactive.type === 'button_reply')
      return msg.interactive.button_reply.title.trim().toLowerCase()
    if (msg.interactive.type === 'list_reply')
      return msg.interactive.list_reply.title.trim().toLowerCase()
  }
  return null
}

export function extrairValor(texto) {
  const match = texto.match(/\d+(?:[.,]\d{1,2})?/)
  if (!match) return null
  return parseFloat(match[0].replace(',', '.'))
}

export function detectarIntencao(texto) {
  if (!texto) return 'desconhecido'
  if (/^(oi|olá|ola|hey|bom dia|boa tarde|boa noite|start|iniciar)/.test(texto)) return 'saudacao'
  if (/gastei|gasto|paguei|comprei/.test(texto)) return 'registrar_gasto'
  if (/saldo|como (tô|to|estou)|resumo|quanto|bucket/.test(texto)) return 'consultar'
  if (/relatório|relatorio|mês|mes/.test(texto)) return 'relatorio'
  if (/ajuda|help|menu|opções|opcoes/.test(texto)) return 'ajuda'
  return 'livre'
}

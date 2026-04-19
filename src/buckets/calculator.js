export function calcularBuckets(renda, percentuais = { necessidades: 50, desejos: 30, reserva: 20 }) {
  const necessidades = Number(((renda * percentuais.necessidades) / 100).toFixed(2))
  const desejos = Number(((renda * percentuais.desejos) / 100).toFixed(2))
  const reserva = Number(((renda * percentuais.reserva) / 100).toFixed(2))

  return { necessidades, desejos, reserva }
}

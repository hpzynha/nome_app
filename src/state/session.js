import { supabase } from '../db/supabase.js'

export async function getSession(telefone) {
  const { data } = await supabase
    .from('sessoes')
    .select('*')
    .eq('telefone', telefone)
    .single()

  if (data) return data

  const { data: nova } = await supabase
    .from('sessoes')
    .insert({ telefone, estado: 'idle', contexto: {} })
    .select()
    .single()

  return nova
}

export async function setSession(telefone, estado, contexto = {}) {
  await supabase
    .from('sessoes')
    .upsert(
      {
        telefone,
        estado,
        contexto,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'telefone' }
    )
}

export async function resetSession(telefone) {
  await setSession(telefone, 'idle', {})
}

export async function getProfile(telefone) {
  const { data } = await supabase
    .from('profiles')
    .select('*')
    .eq('telefone', telefone)
    .single()
  return data
}

export async function criarProfile(telefone, nome) {
  const { data } = await supabase
    .from('profiles')
    .insert({ telefone, nome })
    .select()
    .single()
  return data
}

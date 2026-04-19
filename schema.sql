create extension if not exists "uuid-ossp";

-- Perfis dos usuários
create table profiles (
  id uuid primary key default gen_random_uuid(),
  telefone text unique not null,
  nome text,
  renda numeric(12,2),
  bucket_necessidades_pct int default 50,
  bucket_desejos_pct int default 30,
  bucket_reserva_pct int default 20,
  dashboard_token text unique default gen_random_uuid()::text,
  onboarding_completo boolean default false,
  created_at timestamptz default now()
);

-- Cartões de crédito do usuário
create table cartoes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  nome text not null,
  dia_fechamento int not null,
  dia_vencimento int not null,
  created_at timestamptz default now()
);

-- Categorias dos gastos
create table categorias (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  bucket text not null check (bucket in ('necessidades','desejos','reserva'))
);

-- Inserir categorias padrão
insert into categorias (nome, bucket) values
  ('mercado', 'necessidades'),
  ('aluguel', 'necessidades'),
  ('contas', 'necessidades'),
  ('transporte', 'necessidades'),
  ('saúde', 'necessidades'),
  ('restaurante', 'desejos'),
  ('lazer', 'desejos'),
  ('roupa', 'desejos'),
  ('viagem', 'desejos'),
  ('assinatura', 'desejos'),
  ('investimento', 'reserva'),
  ('poupança', 'reserva'),
  ('emergência', 'reserva'),
  ('outros', 'desejos');

-- Transações / gastos
create table transacoes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  descricao text not null,
  valor numeric(12,2) not null,
  bucket text not null check (bucket in ('necessidades','desejos','reserva')),
  tipo text not null check (tipo in ('debito','credito_avista','credito_parcelado')),
  cartao_id uuid references cartoes(id),
  total_parcelas int default 1,
  parcela_atual int default 1,
  grupo_parcela_id uuid,
  data_transacao date not null default current_date,
  mes_referencia date not null,
  categoria_id uuid references categorias(id),
  created_at timestamptz default now()
);

-- Estado da conversa (sessão do bot)
create table sessoes (
  id uuid primary key default gen_random_uuid(),
  telefone text unique not null,
  user_id uuid references profiles(id),
  estado text not null default 'idle',
  contexto jsonb not null default '{}',
  updated_at timestamptz default now()
);

-- RLS
alter table profiles    enable row level security;
alter table cartoes     enable row level security;
alter table transacoes  enable row level security;
alter table sessoes     enable row level security;

-- Service role bypassa RLS (o bot usa service key)
-- Nenhuma policy necessária para service role
-- Para o dashboard (anon key com token):
create policy "dashboard_token_access" on profiles
  for select using (dashboard_token = current_setting('app.dashboard_token', true));

create policy "dashboard_token_transacoes" on transacoes
  for select using (
    user_id in (
      select id from profiles
      where dashboard_token = current_setting('app.dashboard_token', true)
    )
  );

create policy "dashboard_token_update_transacoes" on transacoes
  for update using (
    user_id in (
      select id from profiles
      where dashboard_token = current_setting('app.dashboard_token', true)
    )
  );

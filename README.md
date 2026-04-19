# NOME_APP Bot

Chatbot financeiro no WhatsApp que ajuda brasileiros a organizar dinheiro pelo método 50-30-20.

## Setup

### 1. Supabase

1. Crie um projeto no [Supabase](https://supabase.com)
2. Vá para o SQL Editor
3. Execute o conteúdo do arquivo `schema.sql`
4. Anote a URL do projeto e a Service Role Key (Settings > API)

### 2. Meta WhatsApp

1. Crie um app no [Meta for Developers](https://developers.facebook.com)
2. Adicione o produto WhatsApp
3. Configure o webhook:
   - URL: `https://seu-railway-url.railway.app/webhook`
   - Token: valor de `WEBHOOK_VERIFY_TOKEN` no `.env`
   - Assinar: `messages`
4. Anote o Phone Number ID e o Access Token permanente

### 3. Configuração

1. Copie `.env.example` para `.env`
2. Preencha as variáveis:
   ```env
   WHATSAPP_TOKEN=seu_token_permanente_aqui
   WHATSAPP_PHONE_ID=seu_phone_number_id_aqui
   WEBHOOK_VERIFY_TOKEN=token_aleatorio_que_voce_cria_ex_lara2024xpto
   SUPABASE_URL=https://xxxx.supabase.co
   SUPABASE_SERVICE_KEY=sua_service_role_key
   ```

### 4. Instalação e Execução

```bash
npm install
npm run dev
```

### 5. Deploy (Railway)

1. Conecte o repositório no Railway
2. Configure as variáveis de ambiente
3. Atualize a URL do webhook no Meta

## Estrutura

```
src/
├── index.js              # Servidor Express + webhook
├── db/
│   └── supabase.js       # Cliente Supabase
├── whatsapp/
│   ├── sender.js         # Envia mensagens via Meta API
│   ├── parser.js         # Interpreta mensagens recebidas
│   └── templates.js      # Templates de mensagem (futuro)
├── handlers/             # Handlers de conversa (futuro)
├── state/
│   └── session.js        # Gerencia estado da conversa
└── buckets/
    └── calculator.js     # Lógica 50-30-20
```

## Próximos Passos

- Prompt 2: Implementar handlers de conversa
- Prompt 3: Dashboard web
- Prompt 4: Funcionalidades avançadas
- Prompt 5: Melhorias e refinamentos
- Prompt 6: Deploy e produção

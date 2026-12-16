# EraFlow

EraFlow é uma aplicação web moderna que utiliza Inteligência Artificial para transformar fotos comuns em retratos estilizados de diferentes épocas e estilos artísticos.

## Funcionalidades Principais
- **Transformação com IA:** Integração com o modelo SDXL (via Replicate) para processamento de imagens.
- **Gerenciamento de Planos:** Sistema de tiers (Gratuito/Pago) com controle de limites via Supabase.
- **Dashboard Intuitivo:** Interface Bento-box moderna, responsiva e focada na experiência do usuário.
- **Ativação de Códigos:** Sistema de resgate de códigos promocionais para upgrade de planos.

## Tecnologias Utilizadas
- **Framework:** Next.js 16 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS v4
- **Banco de Dados/Auth:** Supabase
- **IA/ML:** Replicate API (Stable Diffusion XL)

## Como rodar localmente

1. Clone o repositório:
   `git clone https://github.com/fernandoeliojr/EraFlow.git`
   `cd EraFlow`

2. Instale as dependências:
   `npm install`

3. Configure o arquivo `.env.local` na raiz:
   `REPLICATE_API_TOKEN=seu_token_aqui`
   `NEXT_PUBLIC_SUPABASE_URL=sua_url_supabase`
   `NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_key_supabase`

4. Inicie o servidor:
   `npm run dev`

© Direitos reservados - Atlas System

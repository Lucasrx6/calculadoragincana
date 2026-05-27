# 🎪 Calculadora Gincana Copa Junina 2026 — CEFLOG

Aplicação web Next.js para calcular pontos da Gincana da Copa Junina 2026 do Centro de Ensino Fundamental Lobo Guará (CEFLOG).

## Funcionalidades

- **Ranking de custo-benefício** — veja quais itens dão mais pontos por real gasto
- **Calculadora interativa** — monte seu carrinho e veja total de pontos + gasto em tempo real
- **Sugestão por orçamento** — preenche automaticamente o melhor carrinho para R$30, R$50 ou R$100
- **Configurações** — edite preços e pontos, exporte/importe JSON, restaure padrões
- **Persistência local** — tudo salvo no `localStorage`, sem servidor

## Como rodar localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Acessar em http://localhost:3000

# Build de produção
npm run build
```

## Estrutura de telas

```
/ (Ranking)          → Melhores custo-benefício + ranking completo com filtros
/calculadora         → Simulador de carrinho com totais em tempo real
/configuracoes       → Editar itens, preços, pontos + importar/exportar
```

## Deploy na Vercel

### Via CLI

```bash
npm i -g vercel
vercel
```

### Via Dashboard

1. Acesse [vercel.com/new](https://vercel.com/new)
2. Importe o repositório do GitHub
3. Framework Preset: **Next.js** (auto-detectado)
4. Clique em **Deploy**

> Nenhuma variável de ambiente necessária — a app roda 100% client-side.

## Estrutura de pastas

```
app/
  layout.tsx          # Layout raiz (fontes, header, footer, toasts)
  page.tsx            # Tela de ranking
  calculadora/
    page.tsx          # Simulador de carrinho
  configuracoes/
    page.tsx          # Configurações e backup
components/
  BandeirinhasSVG.tsx # Decoração SVG animada
  Header.tsx          # Cabeçalho com nav
  Footer.tsx
  ItemCard.tsx        # Card de item (ranking)
  ItemRow.tsx         # Linha de item (calculadora)
  BadgeAvaliacao.tsx  # Badge EXCELENTE/BOM/EVITE
  StatCard.tsx        # Cards de estatística
  Modal.tsx           # Modal genérico
  ToastProvider.tsx   # Sistema de notificações
lib/
  types.ts            # Tipos TypeScript
  calculations.ts     # Funções de cálculo puras
  storage.ts          # Camada localStorage (SSR-safe)
  seed.ts             # Dados iniciais
  iconMap.ts          # Mapeamento de ícones
  categoryConfig.ts   # Cores e rótulos de categorias
data/
  itens-seed.json     # Dados seed (preços e pontos)
```

## Fórmulas de cálculo

| Métrica | Fórmula | Avaliação |
|---|---|---|
| pts/R$ | `pontos / precoMedio` | ≥100: EXCELENTE, ≥70: Muito bom, ≥45: Bom, ≥35: Mediano, <35: Evite |

## Tecnologias

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** (paleta temática junina)
- **lucide-react** (ícones)
- **localStorage** (persistência, sem backend)
- **Google Fonts**: Lilita One + Nunito

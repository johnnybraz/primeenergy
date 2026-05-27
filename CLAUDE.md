# Painel Johnny — Documentação do Projeto

## O que é esse projeto
Painel web de prospecção de leads de energia renovável. Permite organizar, filtrar e acompanhar o status de contato com 1.387 empresas extraídas de base CNPJ (região SP).

## Stack
- **Frontend:** React 19 + Vite 8 + TypeScript + Tailwind CSS v4
- **Banco de dados:** Supabase (PostgreSQL)
- **Deploy:** Netlify (CI/CD automático via GitHub)
- **Repositório:** https://github.com/johnnybraz/primeenergy

## Credenciais Supabase
- **URL:** https://beoltshxmoltsheuwidm.supabase.co
- **Anon key:** no arquivo `.env` (não sobe para o GitHub)
- **Tabela principal:** `leads`

## Estrutura de pastas
```
src/
  App.tsx                  — layout principal, controle de view (home/leads)
  components/
    Sidebar.tsx            — navegação lateral (Início + cidades)
    Dashboard.tsx          — tela inicial com KPIs e gráficos
    Filters.tsx            — barra de filtros (busca, status, toggle lista/card, CSV)
    LeadsTable.tsx         — tabela com ordenação por coluna
    LeadCard.tsx           — card compacto para view em grade
    StatusBadge.tsx        — badge clicável que salva status no Supabase
    Pagination.tsx         — paginação (50 por página)
    Toast.tsx              — notificações de feedback
  hooks/
    useLeads.ts            — fetch de todos os leads, filtros, sort, paginação, dados do dashboard
    useToast.ts            — sistema de toasts
  lib/
    supabase.ts            — cliente Supabase
    exportCsv.ts           — exportação CSV com BOM UTF-8
  types/
    lead.ts                — interface Lead, StatusProspeccao, STATUS_LABELS, STATUS_COLORS
    database.ts            — tipagem do banco para o Supabase client
scripts/
  import.js               — importa leads.xlsx para o Supabase (já executado, não rodar de novo)
```

## Schema da tabela `leads`
Colunas vindas da planilha: `cnpj`, `razao_social`, `nome_fantasia`, `situacao`, `data_situacao`, `data_fundacao`, `matriz_filial`, `total_filiais`, `porte`, `regime_tributario`, `natureza_juridica`, `end_logradouro`, `end_numero`, `end_bairro`, `end_municipio`, `end_estado`, `end_complemento`, `end_cep`, `atividade_principal`, `funcionarios`, `telefones`, `emails`, `socios`

Coluna gerada: `nome_exibicao` — usa `nome_fantasia` ou fallback para `razao_social`

Colunas de prospecção: `status_prospeccao`, `observacoes`, `data_contato`

Status possíveis: `nao_contatado` | `contatado` | `em_negociacao` | `fechado` | `sem_interesse`

## Identidade visual
- **Header:** `bg-slate-950` (preto)
- **Sidebar:** `bg-slate-900` (cinza escuro)
- **Destaque/accent:** `orange-500` (laranja)
- **Botões primários:** `bg-orange-500`
- **Fundo geral:** `bg-gray-100`
- **Fonte:** sistema (sans-serif)

## Funcionalidades implementadas
- Sidebar com Início e lista de cidades (colapsa ao selecionar cidade)
- Dashboard: 5 KPIs por status, barra de progresso, top 10 cidades (barras `slate-700`), últimos atualizados
- Tabela com ordenação por coluna, header `slate-900`, hover `orange-50`
- Cards compactos (grade responsiva 2–4 colunas)
- Toggle lista/card
- Busca por nome, CNPJ ou cidade
- Filtro por status de prospecção
- StatusBadge inline com dropdown — salva no Supabase com toast
- Paginação 50 leads/página
- Exportar CSV dos leads filtrados (UTF-8 com BOM para Excel)

## Deploy
- **Netlify:** CI/CD automático — todo `git push` na branch `main` aciona rebuild
- Variáveis de ambiente no Netlify: `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`
- Arquivo `netlify.toml` configura build e redirect SPA

## Comandos úteis
```bash
npm run dev      # inicia dev server em localhost:5173
npm run build    # build de produção
git add . && git commit -m "mensagem" && git push   # deploy
```

## Regras importantes
- Não rodar `scripts/import.js` novamente — os 1.387 leads já estão no Supabase
- Não modificar schema do banco sem avisar
- Sempre mostrar toast de feedback nas operações
- Textos e datas em pt-BR
- Tailwind v4: usar `@import "tailwindcss"` no CSS (não as diretivas v3)
- PostCSS: usar `@tailwindcss/postcss` (não `tailwindcss` direto)

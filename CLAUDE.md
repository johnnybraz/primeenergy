# Contexto do Projeto — Painel de Prospecção Prime Energy

## O que é esse projeto
Painel web para organizar e filtrar leads de clientes da CPFL com potencial para se tornarem clientes da Prime Energy (Energia por Assinatura e Mercado Livre de Energia).

## Stack
- **Frontend:** React + Vite + TypeScript + Tailwind CSS
- **Banco de dados:** Supabase (PostgreSQL)
- **Deploy:** Netlify
- **Dados:** Planilha .xlsx/.csv com ~1.360 clientes e 25 colunas

## Estrutura esperada dos dados
A planilha contém clientes da CPFL com colunas como:
- Cidade
- Ramo de atividade / segmento
- Consumo (kWh ou valor da fatura)
- CNPJ / Razão Social
- Contato (telefone, e-mail)
- Endereço
- Outras colunas relevantes para prospecção

## Funcionalidades do painel
1. **Filtros combinados:** cidade, ramo de atividade, faixa de consumo, status de contato
2. **Busca rápida:** por nome, CNPJ ou cidade
3. **Ordenação:** por consumo (maior para menor), cidade, ramo
4. **Status de prospecção:** Não contatado / Contatado / Em negociação / Fechado / Sem interesse
5. **Visualização em tabela** com colunas configuráveis
6. **Exportar filtrados** para CSV
7. **Contador:** total de leads e total filtrado visível sempre

## Regras importantes
- Não modificar estrutura do banco sem avisar
- Sempre mostrar feedback visual (loading, toast) nas operações
- Datas e textos em pt-BR
- Não instalar dependências sem perguntar antes
- Implementar uma funcionalidade por vez
- Listar arquivos antes de modificar qualquer coisa

## Supabase
- Tabela principal: `leads`
- Colunas mínimas esperadas: `id`, `cidade`, `ramo`, `razao_social`, `consumo_kwh`, `fatura_valor`, `telefone`, `email`, `status`, `created_at`
- Auth: não necessário na versão inicial (uso pessoal)

## Identidade visual
- Cores Prime Energy: azul `#1B4F72`, teal `#0F766E`, branco
- Fonte: sistema (sans-serif)
- Layout limpo, focado em produtividade

## Objetivo final
Ferramenta de uso pessoal para o parceiro Prime Energy organizar sua carteira de leads, priorizar quem contatar primeiro (maior consumo = maior economia = maior comissão) e registrar o andamento de cada prospecção.
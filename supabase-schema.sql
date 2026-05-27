-- ==============================================
-- Prime Energy — Schema da tabela leads
-- Execute no SQL Editor do Supabase
-- ==============================================

create table leads (
  id                uuid primary key default gen_random_uuid(),

  -- Identificação
  cnpj              text,
  razao_social      text,
  nome_fantasia     text,
  nome_exibicao     text generated always as (
                      coalesce(nullif(trim(nome_fantasia), ''), razao_social)
                    ) stored,

  -- Status da empresa (dados CNPJ)
  situacao          text,
  data_situacao     date,
  data_fundacao     date,
  matriz_filial     text,
  total_filiais     integer,
  porte             text,
  regime_tributario text,
  natureza_juridica text,

  -- Endereço
  end_logradouro    text,
  end_numero        text,
  end_bairro        text,
  end_municipio     text,
  end_estado        text default 'SP',
  end_complemento   text,
  end_cep           text,

  -- Atividade
  atividade_principal text,
  funcionarios      integer,

  -- Contato
  telefones         text,
  emails            text,
  socios            text,

  -- Prospecção
  status_prospeccao text not null default 'nao_contatado'
                    check (status_prospeccao in (
                      'nao_contatado',
                      'contatado',
                      'em_negociacao',
                      'fechado',
                      'sem_interesse'
                    )),
  observacoes       text,
  data_contato      date,

  -- Controle
  created_at        timestamptz default now(),
  updated_at        timestamptz default now()
);

-- Índices para performance nos filtros
create index on leads(end_municipio);
create index on leads(atividade_principal);
create index on leads(status_prospeccao);
create index on leads(porte);

-- Trigger para atualizar updated_at automaticamente
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger leads_updated_at
  before update on leads
  for each row execute function set_updated_at();

-- RLS: permite leitura e escrita com anon key
alter table leads enable row level security;

create policy "Acesso total via anon key"
  on leads for all
  using (true)
  with check (true);

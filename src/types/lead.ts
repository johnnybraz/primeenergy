export type StatusProspeccao =
  | 'nao_contatado'
  | 'contatado'
  | 'em_negociacao'
  | 'fechado'
  | 'sem_interesse'

export interface Lead {
  id: string
  cnpj: string | null
  razao_social: string | null
  nome_fantasia: string | null
  nome_exibicao: string | null
  situacao: string | null
  data_situacao: string | null
  data_fundacao: string | null
  matriz_filial: string | null
  total_filiais: number | null
  porte: string | null
  regime_tributario: string | null
  natureza_juridica: string | null
  end_logradouro: string | null
  end_numero: string | null
  end_bairro: string | null
  end_municipio: string | null
  end_estado: string | null
  end_complemento: string | null
  end_cep: string | null
  atividade_principal: string | null
  funcionarios: number | null
  telefones: string | null
  emails: string | null
  socios: string | null
  status_prospeccao: StatusProspeccao
  observacoes: string | null
  data_contato: string | null
  created_at: string
  updated_at: string
}

export const STATUS_LABELS: Record<StatusProspeccao, string> = {
  nao_contatado: 'Não contatado',
  contatado: 'Contatado',
  em_negociacao: 'Em negociação',
  fechado: 'Fechado',
  sem_interesse: 'Sem interesse',
}

export const STATUS_COLORS: Record<StatusProspeccao, string> = {
  nao_contatado: 'bg-gray-100 text-gray-700',
  contatado: 'bg-blue-100 text-blue-700',
  em_negociacao: 'bg-yellow-100 text-yellow-700',
  fechado: 'bg-green-100 text-green-700',
  sem_interesse: 'bg-red-100 text-red-700',
}

import type { Lead } from '../types/lead'
import { STATUS_LABELS } from '../types/lead'

export function exportToCsv(leads: Lead[]) {
  const headers = [
    'Nome', 'CNPJ', 'Razão Social', 'Município', 'Estado', 'Bairro',
    'Logradouro', 'Número', 'CEP', 'Atividade Principal', 'Porte',
    'Funcionários', 'Regime Tributário', 'Natureza Jurídica',
    'Telefones', 'Emails', 'Sócios',
    'Status Prospecção', 'Observações', 'Data Contato',
  ]

  function esc(v: string | number | null | undefined) {
    return `"${String(v ?? '').replace(/"/g, '""')}"`
  }

  const rows = leads.map(l => [
    esc(l.nome_exibicao),
    esc(l.cnpj),
    esc(l.razao_social),
    esc(l.end_municipio),
    esc(l.end_estado),
    esc(l.end_bairro),
    esc(l.end_logradouro),
    esc(l.end_numero),
    esc(l.end_cep),
    esc(l.atividade_principal),
    esc(l.porte),
    esc(l.funcionarios),
    esc(l.regime_tributario),
    esc(l.natureza_juridica),
    esc(l.telefones),
    esc(l.emails),
    esc(l.socios),
    esc(STATUS_LABELS[l.status_prospeccao]),
    esc(l.observacoes),
    esc(l.data_contato),
  ].join(','))

  const csv = [headers.map(h => `"${h}"`).join(','), ...rows].join('\n')
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `prime-energy-leads-${new Date().toISOString().split('T')[0]}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

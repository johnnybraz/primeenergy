import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import { StatusBadge } from './StatusBadge'
import type { Lead, StatusProspeccao } from '../types/lead'
import type { SortField, SortDir } from '../hooks/useLeads'

interface Col {
  key: SortField
  label: string
  hide?: string
}

const COLS: Col[] = [
  { key: 'nome_exibicao',     label: 'Nome' },
  { key: 'cnpj',              label: 'CNPJ',     hide: 'hidden lg:table-cell' },
  { key: 'end_municipio',     label: 'Município' },
  { key: 'status_prospeccao', label: 'Status' },
]

function SortIcon({ active, dir }: { active: boolean; dir: SortDir }) {
  if (!active) return <ChevronsUpDown className="w-3 h-3 opacity-30" />
  return dir === 'asc' ? <ChevronUp className="w-3 h-3 text-orange-500" /> : <ChevronDown className="w-3 h-3 text-orange-500" />
}

interface Props {
  leads: Lead[]
  sortField: SortField
  sortDir: SortDir
  onSort: (f: SortField) => void
  onUpdateStatus: (id: string, s: StatusProspeccao) => void
  onToast: (msg: string, type: 'success' | 'error') => void
}

export function LeadsTable({ leads, sortField, sortDir, onSort, onUpdateStatus, onToast }: Props) {
  if (leads.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400 text-sm bg-white rounded-xl border border-gray-200">
        Nenhum lead encontrado com os filtros aplicados.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-900">
            {COLS.map(col => (
              <th
                key={col.key}
                onClick={() => onSort(col.key)}
                className={`px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wide
                  whitespace-nowrap cursor-pointer select-none hover:text-white hover:bg-slate-800 transition-colors ${col.hide ?? ''}`}
              >
                <div className="flex items-center gap-1">
                  {col.label}
                  <SortIcon active={sortField === col.key} dir={sortDir} />
                </div>
              </th>
            ))}
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wide hidden lg:table-cell">
              Contato
            </th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead, i) => (
            <tr
              key={lead.id}
              className={`border-b border-gray-100 hover:bg-orange-50/50 transition-colors
                ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}
            >
              <td className="px-4 py-3 max-w-[200px]">
                <div className="font-semibold text-gray-900 truncate" title={lead.nome_exibicao ?? ''}>
                  {lead.nome_exibicao ?? '—'}
                </div>
                {lead.nome_fantasia && lead.razao_social && lead.nome_fantasia !== lead.razao_social && (
                  <div className="text-xs text-gray-400 truncate">{lead.razao_social}</div>
                )}
              </td>

              <td className="px-4 py-3 text-gray-500 font-mono text-xs hidden lg:table-cell whitespace-nowrap">
                {lead.cnpj ?? '—'}
              </td>

              <td className="px-4 py-3 text-gray-700 whitespace-nowrap font-medium">
                {lead.end_municipio ?? '—'}
              </td>

              <td className="px-4 py-3">
                <StatusBadge
                  id={lead.id}
                  status={lead.status_prospeccao}
                  onUpdate={onUpdateStatus}
                  onToast={onToast}
                />
              </td>

              <td className="px-4 py-3 hidden lg:table-cell max-w-[180px]">
                {lead.telefones && (
                  <div className="text-xs text-gray-500 truncate">
                    {lead.telefones.split('|')[0].trim()}
                  </div>
                )}
                {lead.emails && (
                  <div className="text-xs text-orange-500 truncate">
                    {lead.emails.split('|')[0].trim()}
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

import { Search, X, Download, List, LayoutGrid } from 'lucide-react'
import { STATUS_LABELS, type StatusProspeccao } from '../types/lead'
import type { LeadFilters } from '../hooks/useLeads'

const ALL_STATUSES: StatusProspeccao[] = [
  'nao_contatado', 'contatado', 'em_negociacao', 'fechado', 'sem_interesse',
]

export type ViewMode = 'list' | 'card'

interface Props {
  filters: LeadFilters
  filteredCount: number
  totalCount: number
  viewMode: ViewMode
  onFilter: (key: keyof LeadFilters, value: string) => void
  onClear: () => void
  onExport: () => void
  onViewMode: (v: ViewMode) => void
}

export function Filters({ filters, filteredCount, totalCount, viewMode, onFilter, onClear, onExport, onViewMode }: Props) {
  const hasFilters = filters.search || filters.status

  return (
    <div className="bg-white rounded-xl border border-gray-200 px-4 py-3 shadow-sm space-y-2">
      <div className="flex flex-wrap gap-2 items-center">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar nome, CNPJ..."
            value={filters.search}
            onChange={e => onFilter('search', e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
          />
        </div>

        {/* Status */}
        <select
          value={filters.status}
          onChange={e => onFilter('status', e.target.value)}
          className={`text-sm border rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 transition-colors
            ${filters.status ? 'border-orange-400 text-gray-900' : 'border-gray-200 text-gray-600'}`}
        >
          <option value="">Todos os status</option>
          {ALL_STATUSES.map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
        </select>

        {hasFilters && (
          <button
            onClick={onClear}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            Limpar
          </button>
        )}

        {/* View toggle */}
        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={() => onViewMode('list')}
            title="Lista"
            className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-slate-900 text-white' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => onViewMode('card')}
            title="Cards"
            className={`p-2 transition-colors ${viewMode === 'card' ? 'bg-slate-900 text-white' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>

        {/* Export */}
        <button
          onClick={onExport}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium shadow-sm"
        >
          <Download className="w-4 h-4" />
          CSV
        </button>
      </div>

      <p className="text-xs text-gray-400">
        Mostrando{' '}
        <span className="font-semibold text-gray-700">{filteredCount.toLocaleString('pt-BR')}</span>
        {' '}de{' '}
        <span className="font-semibold text-gray-700">{totalCount.toLocaleString('pt-BR')}</span>
        {' '}leads
      </p>
    </div>
  )
}

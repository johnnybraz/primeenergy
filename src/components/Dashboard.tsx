import { Users, PhoneCall, Handshake, CheckCircle2, XCircle } from 'lucide-react'
import { STATUS_LABELS, STATUS_COLORS, type StatusProspeccao } from '../types/lead'
import { StatusBadge } from './StatusBadge'
import type { Lead } from '../types/lead'

interface StatusCounts extends Record<StatusProspeccao, number> {}

interface Props {
  totalCount: number
  statusCounts: StatusCounts
  topCities: [string, number][]
  recentContacts: Lead[]
  onUpdateStatus: (id: string, s: StatusProspeccao) => void
  onToast: (msg: string, type: 'success' | 'error') => void
  onCityClick: (city: string) => void
}

const KPI_CONFIG = [
  { key: 'nao_contatado' as StatusProspeccao, label: 'Não contatados', icon: Users,        color: 'text-gray-500',  bg: 'bg-gray-50',   border: 'border-gray-200' },
  { key: 'contatado'     as StatusProspeccao, label: 'Contatados',     icon: PhoneCall,     color: 'text-blue-600',  bg: 'bg-blue-50',   border: 'border-blue-200' },
  { key: 'em_negociacao' as StatusProspeccao, label: 'Em negociação',  icon: Handshake,     color: 'text-yellow-600',bg: 'bg-yellow-50', border: 'border-yellow-200' },
  { key: 'fechado'       as StatusProspeccao, label: 'Fechados',       icon: CheckCircle2,  color: 'text-green-600', bg: 'bg-orange-50',  border: 'border-green-200' },
  { key: 'sem_interesse' as StatusProspeccao, label: 'Sem interesse',  icon: XCircle,       color: 'text-red-500',   bg: 'bg-red-50',    border: 'border-red-200' },
]

const STATUS_BAR_COLORS: Record<StatusProspeccao, string> = {
  nao_contatado:  'bg-gray-300',
  contatado:      'bg-blue-400',
  em_negociacao:  'bg-yellow-400',
  fechado:        'bg-orange-500',
  sem_interesse:  'bg-red-400',
}

export function Dashboard({ totalCount, statusCounts, topCities, recentContacts, onUpdateStatus, onToast, onCityClick }: Props) {
  const maxCity = topCities[0]?.[1] ?? 1
  const contacted = totalCount - statusCounts.nao_contatado
  const contactedPct = totalCount > 0 ? Math.round((contacted / totalCount) * 100) : 0

  return (
    <div className="space-y-6 max-w-screen-xl">

      {/* KPI cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {KPI_CONFIG.map(({ key, label, icon: Icon, color, bg, border }) => (
          <div key={key} className={`${bg} border ${border} rounded-xl p-4 flex flex-col gap-2`}>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 font-medium">{label}</span>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <p className={`text-2xl font-bold ${color}`}>
              {statusCounts[key].toLocaleString('pt-BR')}
            </p>
            <p className="text-xs text-gray-400">
              {totalCount > 0 ? Math.round((statusCounts[key] / totalCount) * 100) : 0}% do total
            </p>
          </div>
        ))}
      </div>

      {/* Progresso geral */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-700">Progresso da prospecção</h2>
          <span className="text-sm font-bold text-orange-500">{contactedPct}% contatados</span>
        </div>
        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden flex">
          {(Object.entries(statusCounts) as [StatusProspeccao, number][])
            .filter(([, v]) => v > 0)
            .map(([key, val]) => (
              <div
                key={key}
                className={`h-full ${STATUS_BAR_COLORS[key]} transition-all`}
                style={{ width: `${(val / totalCount) * 100}%` }}
                title={`${STATUS_LABELS[key]}: ${val}`}
              />
            ))}
        </div>
        <div className="flex flex-wrap gap-3 mt-3">
          {(Object.entries(STATUS_LABELS) as [StatusProspeccao, string][]).map(([key, label]) => (
            <div key={key} className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className={`w-2.5 h-2.5 rounded-full ${STATUS_BAR_COLORS[key]}`} />
              {label}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Top cidades */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Top 10 cidades por nº de leads</h2>
          <div className="space-y-2.5">
            {topCities.map(([city, count], i) => (
              <button
                key={city}
                onClick={() => onCityClick(city)}
                className="w-full text-left group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-700 group-hover:text-orange-600 transition-colors flex items-center gap-1.5">
                    <span className="text-gray-400 w-4 text-right">{i + 1}.</span>
                    {city}
                  </span>
                  <span className="text-xs font-semibold text-gray-500">{count}</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-orange-500 rounded-full group-hover:bg-orange-600 transition-colors"
                    style={{ width: `${(count / maxCity) * 100}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Últimas atualizações */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">
            Últimos leads atualizados
            {recentContacts.length === 0 && (
              <span className="ml-2 text-xs text-gray-400 font-normal">— nenhum status alterado ainda</span>
            )}
          </h2>

          {recentContacts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-gray-300 gap-2">
              <PhoneCall className="w-8 h-8" />
              <p className="text-sm">Comece a prospectar!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {recentContacts.map(lead => (
                <div key={lead.id} className="flex items-center justify-between gap-3 py-1.5 border-b border-gray-50 last:border-0">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{lead.nome_exibicao ?? '—'}</p>
                    <p className="text-xs text-gray-400">{lead.end_municipio ?? '—'}</p>
                  </div>
                  <StatusBadge
                    id={lead.id}
                    status={lead.status_prospeccao}
                    onUpdate={onUpdateStatus}
                    onToast={onToast}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

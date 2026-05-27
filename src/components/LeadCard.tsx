import { Phone, Mail, Building2 } from 'lucide-react'
import { StatusBadge } from './StatusBadge'
import type { Lead, StatusProspeccao } from '../types/lead'

interface Props {
  lead: Lead
  onUpdateStatus: (id: string, s: StatusProspeccao) => void
  onToast: (msg: string, type: 'success' | 'error') => void
}

export function LeadCard({ lead, onUpdateStatus, onToast }: Props) {
  const phone = lead.telefones?.split('|')[0].trim()
  const email = lead.emails?.split('|')[0].trim()

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md hover:border-orange-300 transition-all flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-semibold text-gray-900 text-sm leading-tight truncate" title={lead.nome_exibicao ?? ''}>
            {lead.nome_exibicao ?? '—'}
          </p>
          {lead.nome_fantasia && lead.razao_social && lead.nome_fantasia !== lead.razao_social && (
            <p className="text-xs text-gray-400 truncate">{lead.razao_social}</p>
          )}
        </div>
        <StatusBadge
          id={lead.id}
          status={lead.status_prospeccao}
          onUpdate={onUpdateStatus}
          onToast={onToast}
        />
      </div>

      <div className="flex items-center gap-1.5 text-xs text-gray-500">
        <Building2 className="w-3.5 h-3.5 shrink-0 text-gray-400" />
        <span className="truncate font-medium">{lead.end_municipio ?? '—'}</span>
        {lead.cnpj && (
          <>
            <span className="text-gray-300">·</span>
            <span className="font-mono text-gray-400 shrink-0">{lead.cnpj}</span>
          </>
        )}
      </div>

      {(phone || email) && (
        <div className="border-t border-gray-100 pt-2 space-y-1">
          {phone && (
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <Phone className="w-3 h-3 shrink-0 text-gray-400" />
              <span className="truncate">{phone}</span>
            </div>
          )}
          {email && (
            <div className="flex items-center gap-1.5 text-xs text-orange-500">
              <Mail className="w-3 h-3 shrink-0" />
              <span className="truncate">{email}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

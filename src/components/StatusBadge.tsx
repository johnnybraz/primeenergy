import { useState, useRef, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { STATUS_LABELS, STATUS_COLORS, type StatusProspeccao } from '../types/lead'

const ALL_STATUSES: StatusProspeccao[] = [
  'nao_contatado', 'contatado', 'em_negociacao', 'fechado', 'sem_interesse',
]

const DOT_COLORS: Record<StatusProspeccao, string> = {
  nao_contatado:  'bg-gray-400',
  contatado:      'bg-blue-500',
  em_negociacao:  'bg-yellow-500',
  fechado:        'bg-green-500',
  sem_interesse:  'bg-red-500',
}

interface Props {
  id: string
  status: StatusProspeccao
  onUpdate: (id: string, status: StatusProspeccao) => void
  onToast: (msg: string, type: 'success' | 'error') => void
}

export function StatusBadge({ id, status, onUpdate, onToast }: Props) {
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function close(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  async function select(next: StatusProspeccao) {
    if (next === status) { setOpen(false); return }
    setOpen(false)
    setSaving(true)
    const prev = status
    onUpdate(id, next)
    const { error } = await supabase.from('leads').update({ status_prospeccao: next } as never).eq('id', id)
    setSaving(false)
    if (error) {
      onUpdate(id, prev)
      onToast('Erro ao salvar status', 'error')
    } else {
      onToast(`Status: ${STATUS_LABELS[next]}`, 'success')
    }
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        disabled={saving}
        className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-opacity
          ${STATUS_COLORS[status]} ${saving ? 'opacity-50' : 'cursor-pointer hover:opacity-80'}`}
      >
        {STATUS_LABELS[status]}
      </button>

      {open && (
        <div className="absolute z-20 top-8 left-0 bg-white border border-gray-200 rounded-xl shadow-xl py-1.5 min-w-[160px]">
          {ALL_STATUSES.map(s => (
            <button
              key={s}
              onClick={() => select(s)}
              className={`w-full text-left px-3 py-1.5 text-xs hover:bg-gray-50 flex items-center gap-2.5 transition-colors
                ${s === status ? 'font-semibold text-gray-900' : 'text-gray-700'}`}
            >
              <span className={`w-2 h-2 rounded-full shrink-0 ${DOT_COLORS[s]}`} />
              {STATUS_LABELS[s]}
              {s === status && <span className="ml-auto text-green-600">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

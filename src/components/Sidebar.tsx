import { LayoutDashboard, MapPin, ChevronDown, X } from 'lucide-react'
import { useState } from 'react'

export type SidebarView = 'home' | 'leads'

interface Props {
  municipios: string[]
  cityCounts: Record<string, number>
  totalCount: number
  view: SidebarView
  selectedCity: string
  onHome: () => void
  onSelectCity: (city: string) => void
}

export function Sidebar({ municipios, cityCounts, totalCount, view, selectedCity, onHome, onSelectCity }: Props) {
  const [expanded, setExpanded] = useState(true)

  function handleSelectCity(city: string) {
    onSelectCity(city)
    setExpanded(false)
  }

  function handleClear() {
    onSelectCity('')
    setExpanded(true)
  }

  return (
    <aside className="w-56 shrink-0 bg-slate-900 flex flex-col h-[calc(100vh-64px)] sticky top-16">

      {/* Início */}
      <button
        onClick={onHome}
        className={`flex items-center gap-3 px-4 py-3.5 text-sm font-medium border-b border-slate-800 transition-all
          ${view === 'home'
            ? 'bg-orange-500 text-white'
            : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
      >
        <LayoutDashboard className="w-4 h-4 shrink-0" />
        Início
      </button>

      {/* Cidades header */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between w-full hover:bg-slate-800 transition-colors group"
      >
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-orange-400" />
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Cidades</span>
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-transform duration-200 ${expanded ? '' : '-rotate-90'}`} />
      </button>

      <div className="overflow-y-auto flex-1 py-1 scrollbar-thin">

        {/* Cidade selecionada colapsada */}
        {!expanded && selectedCity && (
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800 border-b border-slate-700">
            <span className="text-sm font-semibold text-orange-400 truncate">{selectedCity}</span>
            <button
              onClick={handleClear}
              className="shrink-0 ml-2 text-slate-500 hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {expanded && (
          <>
            {/* Todas */}
            <button
              onClick={() => { onSelectCity(''); setExpanded(true) }}
              className={`w-full flex items-center justify-between px-4 py-2 text-sm transition-colors
                ${view === 'leads' && selectedCity === ''
                  ? 'bg-slate-700 text-white font-medium border-l-2 border-orange-500'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <span>Todas as cidades</span>
              <span className={`text-xs rounded px-1.5 py-0.5 font-medium
                ${view === 'leads' && selectedCity === ''
                  ? 'bg-orange-500 text-white'
                  : 'bg-slate-800 text-slate-400'}`}>
                {totalCount}
              </span>
            </button>

            {/* Cidades */}
            {municipios.map(city => (
              <button
                key={city}
                onClick={() => handleSelectCity(city)}
                className={`w-full flex items-center justify-between px-4 py-2 text-sm transition-colors
                  ${view === 'leads' && selectedCity === city
                    ? 'bg-slate-700 text-white font-medium border-l-2 border-orange-500'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
              >
                <span className="truncate text-left">{city}</span>
                <span className={`text-xs rounded px-1.5 py-0.5 font-medium shrink-0 ml-2
                  ${view === 'leads' && selectedCity === city
                    ? 'bg-orange-500 text-white'
                    : 'bg-slate-800 text-slate-400'}`}>
                  {cityCounts[city] ?? 0}
                </span>
              </button>
            ))}
          </>
        )}
      </div>
    </aside>
  )
}

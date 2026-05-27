import { useState } from 'react'
import { Zap, Loader2 } from 'lucide-react'
import { useLeads } from './hooks/useLeads'
import { useToast } from './hooks/useToast'
import { Sidebar, type SidebarView } from './components/Sidebar'
import { Dashboard } from './components/Dashboard'
import { Filters, type ViewMode } from './components/Filters'
import { LeadsTable } from './components/LeadsTable'
import { LeadCard } from './components/LeadCard'
import { Pagination } from './components/Pagination'
import { Toast } from './components/Toast'
import { exportToCsv } from './lib/exportCsv'

export default function App() {
  const [sidebarView, setSidebarView] = useState<SidebarView>('home')
  const [viewMode, setViewMode] = useState<ViewMode>('list')

  const {
    leads, allFiltered, filteredCount, totalCount,
    loading, error,
    page, setPage, totalPages,
    sortField, sortDir, toggleSort,
    filters, updateFilter, clearFilters,
    updateLeadStatus, options, cityCounts,
    statusCounts, topCities, recentContacts,
  } = useLeads()

  const { toasts, addToast } = useToast()

  function goToCity(city: string) {
    updateFilter('municipio', city)
    setSidebarView('leads')
  }

  function handleSelectCity(city: string) {
    updateFilter('municipio', city)
    setSidebarView('leads')
  }

  function handleHome() {
    setSidebarView('home')
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-2">
          <p className="text-red-600 font-medium">Erro ao carregar leads</p>
          <p className="text-sm text-gray-500">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-slate-950 text-white px-6 shadow-lg z-30 h-16 flex items-center border-b border-slate-800">
        <div className="max-w-screen-2xl w-full mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center shadow-sm">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <h1 className="text-base font-bold tracking-tight">Painel <span className="text-orange-400">Johnny</span></h1>
          </div>
          {!loading && (
            <span className="text-slate-400 text-sm font-medium">
              {totalCount.toLocaleString('pt-BR')} leads
            </span>
          )}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {!loading && (
          <Sidebar
            municipios={options.municipios}
            cityCounts={cityCounts}
            totalCount={totalCount}
            view={sidebarView}
            selectedCity={filters.municipio}
            onHome={handleHome}
            onSelectCity={handleSelectCity}
          />
        )}

        {/* Main */}
        <main className="flex-1 overflow-y-auto p-5">
          {loading ? (
            <div className="flex items-center justify-center py-32 gap-3 text-gray-500">
              <Loader2 className="w-6 h-6 animate-spin text-orange-600" />
              <span className="text-sm">Carregando leads...</span>
            </div>
          ) : sidebarView === 'home' ? (
            <Dashboard
              totalCount={totalCount}
              statusCounts={statusCounts}
              topCities={topCities}
              recentContacts={recentContacts}
              onUpdateStatus={updateLeadStatus}
              onToast={addToast}
              onCityClick={goToCity}
            />
          ) : (
            <div className="space-y-4">
              <Filters
                filters={filters}
                filteredCount={filteredCount}
                totalCount={totalCount}
                viewMode={viewMode}
                onFilter={updateFilter}
                onClear={clearFilters}
                onViewMode={setViewMode}
                onExport={() => {
                  exportToCsv(allFiltered)
                  addToast(`${filteredCount} leads exportados`, 'success')
                }}
              />

              {viewMode === 'list' ? (
                <LeadsTable
                  leads={leads}
                  sortField={sortField}
                  sortDir={sortDir}
                  onSort={toggleSort}
                  onUpdateStatus={updateLeadStatus}
                  onToast={addToast}
                />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                  {leads.length === 0 ? (
                    <div className="col-span-full text-center py-20 text-gray-400 text-sm bg-white rounded-xl border border-gray-200">
                      Nenhum lead encontrado.
                    </div>
                  ) : (
                    leads.map(lead => (
                      <LeadCard
                        key={lead.id}
                        lead={lead}
                        onUpdateStatus={updateLeadStatus}
                        onToast={addToast}
                      />
                    ))
                  )}
                </div>
              )}

              <Pagination page={page} totalPages={totalPages} onPage={setPage} />
            </div>
          )}
        </main>
      </div>

      <Toast toasts={toasts} />
    </div>
  )
}

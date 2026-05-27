import { useState, useEffect, useMemo, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Lead, StatusProspeccao } from '../types/lead'

export type SortField = keyof Lead
export type SortDir = 'asc' | 'desc'

export interface LeadFilters {
  search: string
  municipio: string
  atividade: string
  porte: string
  status: string
}

const PAGE_SIZE = 50

async function fetchAllLeads(): Promise<Lead[]> {
  const all: Lead[] = []
  const batchSize = 1000
  let from = 0
  while (true) {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('nome_exibicao', { ascending: true })
      .range(from, from + batchSize - 1)
    if (error) throw new Error(error.message)
    if (!data || data.length === 0) break
    all.push(...(data as Lead[]))
    if (data.length < batchSize) break
    from += batchSize
  }
  return all
}

const INITIAL_FILTERS: LeadFilters = {
  search: '',
  municipio: '',
  atividade: '',
  porte: '',
  status: '',
}

export function useLeads() {
  const [allLeads, setAllLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [sortField, setSortField] = useState<SortField>('nome_exibicao')
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  const [filters, setFilters] = useState<LeadFilters>(INITIAL_FILTERS)

  useEffect(() => {
    fetchAllLeads()
      .then(setAllLeads)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    let result = allLeads

    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(l =>
        l.nome_exibicao?.toLowerCase().includes(q) ||
        l.end_municipio?.toLowerCase().includes(q) ||
        l.cnpj?.includes(q)
      )
    }
    if (filters.municipio) result = result.filter(l => l.end_municipio === filters.municipio)
    if (filters.atividade) result = result.filter(l => l.atividade_principal === filters.atividade)
    if (filters.porte) result = result.filter(l => l.porte === filters.porte)
    if (filters.status) result = result.filter(l => l.status_prospeccao === filters.status)

    return [...result].sort((a, b) => {
      const av = a[sortField]
      const bv = b[sortField]
      if (av == null && bv == null) return 0
      if (av == null) return 1
      if (bv == null) return -1
      const cmp = String(av).localeCompare(String(bv), 'pt-BR', { numeric: true })
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [allLeads, filters, sortField, sortDir])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const toggleSort = useCallback((field: SortField) => {
    setSortField(prev => {
      if (prev === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
      else { setSortDir('asc') }
      return field
    })
    setPage(1)
  }, [])

  const updateFilter = useCallback((key: keyof LeadFilters, value: string) => {
    setFilters(f => ({ ...f, [key]: value }))
    setPage(1)
  }, [])

  const clearFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS)
    setPage(1)
  }, [])

  const updateLeadStatus = useCallback((id: string, status: StatusProspeccao) => {
    setAllLeads(leads => leads.map(l => l.id === id ? { ...l, status_prospeccao: status } : l))
  }, [])

  const options = useMemo(() => ({
    municipios: [...new Set(allLeads.map(l => l.end_municipio).filter((v): v is string => !!v))].sort(),
    atividades: [...new Set(allLeads.map(l => l.atividade_principal).filter((v): v is string => !!v))].sort(),
    portes: [...new Set(allLeads.map(l => l.porte).filter((v): v is string => !!v))].sort(),
  }), [allLeads])

  const cityCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const lead of allLeads) {
      if (lead.end_municipio) {
        counts[lead.end_municipio] = (counts[lead.end_municipio] ?? 0) + 1
      }
    }
    return counts
  }, [allLeads])

  const statusCounts = useMemo(() => {
    const counts: Record<StatusProspeccao, number> = {
      nao_contatado: 0, contatado: 0, em_negociacao: 0, fechado: 0, sem_interesse: 0,
    }
    for (const lead of allLeads) counts[lead.status_prospeccao]++
    return counts
  }, [allLeads])

  const topCities = useMemo(() =>
    Object.entries(cityCounts).sort((a, b) => b[1] - a[1]).slice(0, 10),
  [cityCounts])

  const recentContacts = useMemo(() =>
    allLeads
      .filter(l => l.status_prospeccao !== 'nao_contatado')
      .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
      .slice(0, 8),
  [allLeads])

  return {
    leads: paginated,
    allFiltered: filtered,
    filteredCount: filtered.length,
    totalCount: allLeads.length,
    loading,
    error,
    page,
    setPage,
    totalPages,
    sortField,
    sortDir,
    toggleSort,
    filters,
    updateFilter,
    clearFilters,
    updateLeadStatus,
    options,
    cityCounts,
    statusCounts,
    topCities,
    recentContacts,
  }
}

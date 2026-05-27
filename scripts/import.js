import { createClient } from '@supabase/supabase-js'
import XLSX from 'xlsx'
import { readFileSync } from 'fs'

const SUPABASE_URL = 'https://beoltshxmoltsheuwidm.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJlb2x0c2h4bW9sdHNoZXV3aWRtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4MTkwODIsImV4cCI6MjA5NTM5NTA4Mn0.fxdvN5Ri8MXzzE6UgzFp5Q5eCbnaRwZ1UdBTe1F_5gc'
const BATCH_SIZE = 100

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

function excelDateToISO(serial) {
  if (!serial || typeof serial !== 'number') return null
  const date = new Date(Math.round((serial - 25569) * 86400 * 1000))
  if (isNaN(date.getTime())) return null
  return date.toISOString().split('T')[0]
}

function formatCep(val) {
  if (!val) return null
  return String(val).padStart(8, '0').replace(/\D/g, '').padStart(8, '0')
}

function mapRow(row) {
  return {
    cnpj:               row['CNPJ']               ? String(row['CNPJ']).trim()               : null,
    razao_social:       row['RAZAO_SOCIAL']        ? String(row['RAZAO_SOCIAL']).trim()        : null,
    nome_fantasia:      row['NOME_FANTASIA']       ? String(row['NOME_FANTASIA']).trim()       : null,
    situacao:           row['SITUACAO']            ? String(row['SITUACAO']).trim()            : null,
    data_situacao:      excelDateToISO(row['DATA_SITUACAO']),
    data_fundacao:      excelDateToISO(row['DATA_FUNCACAO']),
    matriz_filial:      row['MATRIZ_FILIAL']       ? String(row['MATRIZ_FILIAL']).trim()       : null,
    total_filiais:      row['TOTAL_FILIAIS']       ? Number(row['TOTAL_FILIAIS'])              : null,
    porte:              row['PORTE']               ? String(row['PORTE']).trim()               : null,
    regime_tributario:  row['REGIME_TRIBUTARIO']   ? String(row['REGIME_TRIBUTARIO']).trim()   : null,
    natureza_juridica:  row['NATUREZA_JURIDICA']   ? String(row['NATUREZA_JURIDICA']).trim()   : null,
    end_logradouro:     row['END_LOGRADOURO']      ? String(row['END_LOGRADOURO']).trim()      : null,
    end_numero:         row['END_NUMERO']          ? String(row['END_NUMERO']).trim()          : null,
    end_bairro:         row['END_BAIRRO']          ? String(row['END_BAIRRO']).trim()          : null,
    end_municipio:      row['END_MUNICIPIO']       ? String(row['END_MUNICIPIO']).trim()       : null,
    end_estado:         row['END_ESTADO']          ? String(row['END_ESTADO']).trim()          : 'SP',
    end_complemento:    row['END_COMPLEMENTO']     ? String(row['END_COMPLEMENTO']).trim()     : null,
    end_cep:            formatCep(row['END_CEP']),
    atividade_principal:row['ATIVIDADE_PRINCIPAL'] ? String(row['ATIVIDADE_PRINCIPAL']).trim() : null,
    funcionarios:       row['FUNCIONARIOS'] != null ? Number(row['FUNCIONARIOS'])              : null,
    telefones:          row['TELEFONES']           ? String(row['TELEFONES']).trim()           : null,
    emails:             row['EMAILS']              ? String(row['EMAILS']).trim()              : null,
    socios:             row['SOCIOS']              ? String(row['SOCIOS']).trim()              : null,
    status_prospeccao:  'nao_contatado',
  }
}

async function main() {
  console.log('📂 Lendo leads.xlsx...')
  const wb = XLSX.readFile('leads.xlsx')
  const ws = wb.Sheets[wb.SheetNames[0]]
  const rows = XLSX.utils.sheet_to_json(ws)
  console.log(`✅ ${rows.length} leads encontrados\n`)

  const leads = rows.map(mapRow)

  let inserted = 0
  let errors = 0
  const total = leads.length
  const batches = Math.ceil(total / BATCH_SIZE)

  for (let i = 0; i < batches; i++) {
    const batch = leads.slice(i * BATCH_SIZE, (i + 1) * BATCH_SIZE)
    const { error } = await supabase.from('leads').insert(batch)

    if (error) {
      console.error(`❌ Erro no lote ${i + 1}:`, error.message)
      errors += batch.length
    } else {
      inserted += batch.length
      const pct = Math.round((inserted / total) * 100)
      process.stdout.write(`\r🔄 Progresso: ${inserted}/${total} (${pct}%)`)
    }
  }

  console.log(`\n\n✅ Importação concluída!`)
  console.log(`   Inseridos: ${inserted}`)
  if (errors > 0) console.log(`   Erros:     ${errors}`)
}

main().catch(err => {
  console.error('Erro fatal:', err)
  process.exit(1)
})

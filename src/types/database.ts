import type { Lead } from './lead'

export interface Database {
  public: {
    Tables: {
      leads: {
        Row: Lead
        Insert: Omit<Lead, 'id' | 'nome_exibicao' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Lead, 'id' | 'nome_exibicao' | 'created_at' | 'updated_at'>>
      }
    }
  }
}

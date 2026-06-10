import React, { useState } from 'react'
import { Code2, Wrench, Table2, ChevronDown, ChevronRight, Copy, Check } from 'lucide-react'
import DAXCode from './DAXCode'
import StepByStep from './StepByStep'

const typeConfig = {
  dax_measure: { label: 'Medida DAX', icon: Code2, color: 'text-pbi-yellow', bg: 'bg-pbi-yellow/10 border-pbi-yellow/30' },
  dax_column: { label: 'Coluna Calculada', icon: Code2, color: 'text-pbi-blue', bg: 'bg-pbi-blue/10 border-pbi-blue/30' },
  dax_table: { label: 'Tabela Calculada', icon: Table2, color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/30' },
  m_transform: { label: 'Power Query (M)', icon: Wrench, color: 'text-purple-400', bg: 'bg-purple-400/10 border-purple-400/30' },
}

function SuggestionCard({ suggestion }) {
  const [open, setOpen] = useState(false)
  const cfg = typeConfig[suggestion.type] || typeConfig.dax_measure
  const Icon = cfg.icon

  return (
    <div className={`border rounded-xl overflow-hidden ${cfg.bg}`}>
      <button
        className="w-full flex items-center gap-3 p-4 text-left hover:bg-white/5 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${cfg.bg}`}>
          <Icon size={16} className={cfg.color} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className={`badge text-xs ${cfg.bg} ${cfg.color} border`}>{cfg.label}</span>
            {suggestion.priority === 'high' && (
              <span className="badge bg-red-500/20 text-red-400 border border-red-500/30 text-xs">Alta Prioridade</span>
            )}
          </div>
          <p className="font-medium text-white text-sm mt-1">{suggestion.title}</p>
          <p className="text-pbi-muted text-xs truncate">{suggestion.description}</p>
        </div>
        {open ? (
          <ChevronDown size={16} className="text-pbi-muted flex-shrink-0" />
        ) : (
          <ChevronRight size={16} className="text-pbi-muted flex-shrink-0" />
        )}
      </button>

      {open && (
        <div className="border-t border-pbi-border/50 p-4 space-y-4">
          <div>
            <p className="text-pbi-muted text-xs mb-2 font-medium uppercase tracking-wide">Código</p>
            <DAXCode code={suggestion.code} />
          </div>
          {suggestion.steps && suggestion.steps.length > 0 && (
            <div>
              <p className="text-pbi-muted text-xs mb-3 font-medium uppercase tracking-wide">Como aplicar no Power BI</p>
              <StepByStep steps={suggestion.steps} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function SuggestionsPanel({ suggestions }) {
  const [filter, setFilter] = useState('all')

  const categories = [
    { key: 'all', label: 'Todas' },
    { key: 'dax_measure', label: 'Medidas DAX' },
    { key: 'dax_column', label: 'Colunas Calculadas' },
    { key: 'dax_table', label: 'Tabelas' },
    { key: 'm_transform', label: 'Power Query (M)' },
  ]

  const filtered = filter === 'all' ? suggestions : suggestions.filter(s => s.type === filter)
  const highPriority = filtered.filter(s => s.priority === 'high')
  const rest = filtered.filter(s => s.priority !== 'high')
  const ordered = [...highPriority, ...rest]

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold text-white mb-1">
          {suggestions.length} Sugestões Geradas
        </h3>
        <p className="text-pbi-muted text-xs mb-4">
          Com base na análise dos seus dados, geramos as sugestões abaixo. Clique em cada uma para ver o código e as instruções.
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const count = c.key === 'all' ? suggestions.length : suggestions.filter(s => s.type === c.key).length
            if (count === 0 && c.key !== 'all') return null
            return (
              <button
                key={c.key}
                onClick={() => setFilter(c.key)}
                className={`badge text-xs cursor-pointer transition-colors ${
                  filter === c.key
                    ? 'bg-pbi-yellow text-gray-900'
                    : 'bg-pbi-card border border-pbi-border text-pbi-muted hover:text-white'
                }`}
              >
                {c.label} ({count})
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-3">
        {ordered.map((s, i) => (
          <SuggestionCard key={i} suggestion={s} />
        ))}
      </div>
    </div>
  )
}

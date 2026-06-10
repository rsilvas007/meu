import React, { useState } from 'react'
import { Library, Search, Code2, Wrench, ChevronDown, ChevronRight } from 'lucide-react'
import { daxFunctions, daxCategories } from '../data/daxFunctions'
import { mFunctions, mCategories } from '../data/mFunctions'
import DAXCode from '../components/DAXCode'
import StepByStep from '../components/StepByStep'

function DAXFunctionCard({ fn }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${
      open ? 'border-pbi-yellow/40' : 'border-pbi-border hover:border-pbi-border/70'
    }`}>
      <button
        className="w-full flex items-center gap-3 p-4 text-left bg-pbi-card hover:bg-slate-800/50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-mono font-bold text-pbi-yellow text-sm">{fn.name}</span>
            <span className="badge bg-pbi-darker border border-pbi-border text-pbi-muted text-xs">{fn.category}</span>
          </div>
          <p className="text-pbi-muted text-xs truncate">{fn.description}</p>
        </div>
        {open ? <ChevronDown size={14} className="text-pbi-muted flex-shrink-0" /> : <ChevronRight size={14} className="text-pbi-muted flex-shrink-0" />}
      </button>

      {open && (
        <div className="p-4 border-t border-pbi-border bg-pbi-darker/30 space-y-4">
          <div>
            <p className="text-xs text-pbi-muted font-medium uppercase tracking-wide mb-1">Sintaxe</p>
            <div className="bg-gray-900 rounded-lg px-4 py-2 font-mono text-xs text-green-300 border border-pbi-border">
              {fn.syntax}
            </div>
          </div>

          <div>
            <p className="text-xs text-pbi-muted font-medium uppercase tracking-wide mb-1">Descrição</p>
            <p className="text-sm text-pbi-text">{fn.description}</p>
            {fn.notes && <p className="text-xs text-pbi-muted mt-1 italic">{fn.notes}</p>}
          </div>

          {fn.parameters && fn.parameters.length > 0 && (
            <div>
              <p className="text-xs text-pbi-muted font-medium uppercase tracking-wide mb-2">Parâmetros</p>
              <div className="space-y-1">
                {fn.parameters.map((p, i) => (
                  <div key={i} className="flex gap-3 text-xs">
                    <span className="font-mono text-pbi-yellow min-w-20 flex-shrink-0">{p.name}</span>
                    <span className="text-pbi-muted">{p.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {fn.examples && fn.examples.length > 0 && (
            <div>
              <p className="text-xs text-pbi-muted font-medium uppercase tracking-wide mb-2">Exemplos</p>
              <div className="space-y-3">
                {fn.examples.map((ex, i) => (
                  <div key={i}>
                    <p className="text-xs text-pbi-muted mb-1">{ex.desc}</p>
                    <DAXCode code={ex.code} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {fn.steps && fn.steps.length > 0 && (
            <StepByStep steps={fn.steps} />
          )}
        </div>
      )}
    </div>
  )
}

function MFunctionCard({ fn }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${
      open ? 'border-pbi-blue/40' : 'border-pbi-border hover:border-pbi-border/70'
    }`}>
      <button
        className="w-full flex items-center gap-3 p-4 text-left bg-pbi-card hover:bg-slate-800/50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-mono font-bold text-pbi-blue text-sm">{fn.name}</span>
            <span className="badge bg-pbi-darker border border-pbi-border text-pbi-muted text-xs">{fn.category}</span>
          </div>
          <p className="text-pbi-muted text-xs truncate">{fn.description}</p>
        </div>
        {open ? <ChevronDown size={14} className="text-pbi-muted flex-shrink-0" /> : <ChevronRight size={14} className="text-pbi-muted flex-shrink-0" />}
      </button>

      {open && (
        <div className="p-4 border-t border-pbi-border bg-pbi-darker/30 space-y-4">
          <div>
            <p className="text-xs text-pbi-muted font-medium uppercase tracking-wide mb-1">Sintaxe</p>
            <div className="bg-gray-900 rounded-lg px-4 py-2 font-mono text-xs text-blue-300 border border-pbi-border">
              {fn.syntax}
            </div>
          </div>

          <p className="text-sm text-pbi-text">{fn.description}</p>

          {fn.examples && fn.examples.length > 0 && (
            <div>
              <p className="text-xs text-pbi-muted font-medium uppercase tracking-wide mb-2">Exemplos</p>
              {fn.examples.map((ex, i) => (
                <div key={i}>
                  <p className="text-xs text-pbi-muted mb-1">{ex.desc}</p>
                  <DAXCode code={ex.code} language="m" />
                </div>
              ))}
            </div>
          )}

          {fn.steps && fn.steps.length > 0 && (
            <StepByStep steps={fn.steps} title="Como usar no Power Query" />
          )}
        </div>
      )}
    </div>
  )
}

export default function FunctionsReference() {
  const [mode, setMode] = useState('dax')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todos')

  const functions = mode === 'dax' ? daxFunctions : mFunctions
  const categories = mode === 'dax' ? daxCategories : mCategories

  const filtered = functions.filter(f => {
    const q = search.toLowerCase()
    const matchSearch = !search ||
      f.name.toLowerCase().includes(q) ||
      f.description.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q)
    const matchCat = category === 'Todos' || f.category === category
    return matchSearch && matchCat
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Referência de Funções</h1>
        <p className="section-subtitle">
          {daxFunctions.length}+ funções DAX e {mFunctions.length}+ funções M com sintaxe, exemplos e instruções.
        </p>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-1 bg-pbi-darker rounded-lg p-1 w-fit">
        {[
          { key: 'dax', label: 'DAX', icon: Code2, count: daxFunctions.length },
          { key: 'm', label: 'M (Power Query)', icon: Wrench, count: mFunctions.length },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => { setMode(t.key); setCategory('Todos'); setSearch('') }}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              mode === t.key ? 'bg-pbi-yellow text-gray-900' : 'text-pbi-muted hover:text-white'
            }`}
          >
            <t.icon size={14} />
            {t.label}
            <span className={`text-xs ${mode === t.key ? 'text-gray-700' : 'text-pbi-border'}`}>({t.count}+)</span>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="card space-y-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-pbi-muted" />
          <input
            className="w-full bg-pbi-darker border border-pbi-border rounded-lg pl-9 pr-4 py-2.5 text-white text-sm focus:outline-none focus:border-pbi-yellow"
            placeholder={`Buscar funções ${mode.toUpperCase()}...`}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['Todos', ...categories].map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`badge cursor-pointer transition-colors text-xs ${
                category === cat ? 'bg-pbi-yellow text-gray-900' : 'bg-pbi-card border border-pbi-border text-pbi-muted hover:text-white'
              }`}
            >
              {cat}
              {cat !== 'Todos' && (
                <span className="ml-1 opacity-60">
                  ({functions.filter(f => f.category === cat).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <p className="text-pbi-muted text-xs">
        {filtered.length} função{filtered.length !== 1 ? 'ões' : ''} encontrada{filtered.length !== 1 ? 's' : ''}
        {search && ` para "${search}"`}
      </p>

      <div className="space-y-2">
        {filtered.map(fn =>
          mode === 'dax'
            ? <DAXFunctionCard key={fn.name} fn={fn} />
            : <MFunctionCard key={fn.name} fn={fn} />
        )}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <Library size={40} className="text-pbi-border mx-auto mb-3" />
          <p className="text-pbi-muted">Nenhuma função encontrada para "{search}"</p>
        </div>
      )}
    </div>
  )
}

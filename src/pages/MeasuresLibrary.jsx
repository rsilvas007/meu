import React, { useState } from 'react'
import { BookMarked, Search, Star, Code2, List } from 'lucide-react'
import { measuresLibrary, measureCategories, measureDifficulties } from '../data/measuresLibrary'
import DAXCode from '../components/DAXCode'
import StepByStep from '../components/StepByStep'

const difficultyColor = {
  Iniciante: 'bg-green-500/20 text-green-400 border-green-500/30',
  Intermediário: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Avançado: 'bg-red-500/20 text-red-400 border-red-500/30',
}

function MeasureCard({ measure }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="card border border-pbi-border hover:border-pbi-yellow/40 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`badge border text-xs ${difficultyColor[measure.difficulty]}`}>
              {measure.difficulty}
            </span>
            <span className="badge bg-pbi-card border border-pbi-border text-pbi-muted text-xs">
              {measure.category}
            </span>
          </div>
          <h3 className="font-semibold text-white text-sm">{measure.name}</h3>
          <p className="text-pbi-muted text-xs mt-1">{measure.description}</p>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="flex-shrink-0 btn-secondary text-xs py-1.5 px-3"
        >
          {open ? 'Fechar' : 'Ver DAX'}
        </button>
      </div>

      {measure.prerequisites && (
        <div className="mt-3 flex flex-wrap gap-1">
          {measure.prerequisites.map((p, i) => (
            <span key={i} className="badge bg-pbi-darker border border-pbi-border text-pbi-muted text-xs">
              {p}
            </span>
          ))}
        </div>
      )}

      {open && (
        <div className="mt-4 space-y-4 pt-4 border-t border-pbi-border">
          <DAXCode code={measure.dax} title={measure.name} />
          {measure.steps && <StepByStep steps={measure.steps} />}
        </div>
      )}
    </div>
  )
}

export default function MeasuresLibrary() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todos')
  const [difficulty, setDifficulty] = useState('Todos')

  const filtered = measuresLibrary.filter(m => {
    const matchSearch = !search || m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.description.toLowerCase().includes(search.toLowerCase()) ||
      m.tags?.some(t => t.includes(search.toLowerCase()))
    const matchCat = category === 'Todos' || m.category === category
    const matchDiff = difficulty === 'Todos' || m.difficulty === difficulty
    return matchSearch && matchCat && matchDiff
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Biblioteca de Medidas</h1>
        <p className="section-subtitle">
          {measuresLibrary.length}+ medidas DAX prontas, organizadas por categoria, com pré-requisitos e instruções.
        </p>
      </div>

      {/* Filters */}
      <div className="card space-y-4">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-pbi-muted" />
          <input
            className="w-full bg-pbi-darker border border-pbi-border rounded-lg pl-9 pr-4 py-2.5 text-white text-sm focus:outline-none focus:border-pbi-yellow"
            placeholder="Buscar medidas... (ex: YTD, margem, receita)"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {['Todos', ...measureCategories].map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`badge cursor-pointer transition-colors text-xs ${
                category === cat ? 'bg-pbi-yellow text-gray-900' : 'bg-pbi-card border border-pbi-border text-pbi-muted hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {['Todos', ...measureDifficulties].map(d => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`badge cursor-pointer transition-colors text-xs ${
                difficulty === d ? 'bg-pbi-yellow text-gray-900' : 'bg-pbi-card border border-pbi-border text-pbi-muted hover:text-white'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="text-pbi-muted text-xs">
        {filtered.length} medida{filtered.length !== 1 ? 's' : ''} encontrada{filtered.length !== 1 ? 's' : ''}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map(m => <MeasureCard key={m.id} measure={m} />)}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <BookMarked size={40} className="text-pbi-border mx-auto mb-3" />
          <p className="text-pbi-muted">Nenhuma medida encontrada para "{search}"</p>
        </div>
      )}
    </div>
  )
}

import React, { useState } from 'react'
import { GraduationCap, Clock, ChevronRight, BookOpen, Search, Lightbulb } from 'lucide-react'
import { tutorials, tutorialCategories } from '../data/tutorials'

const categoryColor = {
  Iniciante: { badge: 'bg-green-500/20 text-green-400 border-green-500/30', dot: 'bg-green-400' },
  Intermediário: { badge: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', dot: 'bg-yellow-400' },
  Avançado: { badge: 'bg-red-500/20 text-red-400 border-red-500/30', dot: 'bg-red-400' },
}

function TutorialDetail({ tutorial, onBack }) {
  const [done, setDone] = useState({})
  const toggle = (i) => setDone(prev => ({ ...prev, [i]: !prev[i] }))
  const col = categoryColor[tutorial.category] || categoryColor.Iniciante

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="btn-secondary text-xs py-1.5 px-3">
          ← Voltar
        </button>
        <span className={`badge border text-xs ${col.badge}`}>{tutorial.category}</span>
        <span className="flex items-center gap-1 text-pbi-muted text-xs">
          <Clock size={12} /> {tutorial.duration}
        </span>
      </div>

      <div className="card">
        <h1 className="text-2xl font-bold text-white mb-2">{tutorial.title}</h1>
        <p className="text-pbi-muted text-sm">{tutorial.description}</p>
        {tutorial.tags && (
          <div className="flex flex-wrap gap-1 mt-3">
            {tutorial.tags.map(t => (
              <span key={t} className="badge bg-pbi-darker border border-pbi-border text-pbi-muted text-xs">{t}</span>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-4">
        {tutorial.steps.map((step, i) => (
          <div
            key={i}
            className={`card border cursor-pointer transition-all ${
              done[i] ? 'border-green-500/30 bg-green-500/5 opacity-75' : 'border-pbi-border hover:border-pbi-yellow/40'
            }`}
            onClick={() => toggle(i)}
          >
            <div className="flex gap-4">
              <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                done[i] ? 'bg-green-500 text-white' : 'bg-pbi-yellow text-gray-900'
              }`}>
                {done[i] ? '✓' : i + 1}
              </div>
              <div className="flex-1">
                <h3 className={`font-semibold text-sm mb-2 ${done[i] ? 'line-through text-pbi-muted' : 'text-white'}`}>
                  {step.title}
                </h3>
                <p className={`text-xs leading-relaxed whitespace-pre-line ${done[i] ? 'text-pbi-muted/60' : 'text-pbi-muted'}`}>
                  {step.content}
                </p>
                {step.tip && (
                  <div className="mt-3 flex items-start gap-2 p-2 bg-pbi-yellow/10 border border-pbi-yellow/30 rounded-lg">
                    <Lightbulb size={12} className="text-pbi-yellow flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-pbi-yellow/80">{step.tip}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card bg-pbi-yellow/5 border border-pbi-yellow/20">
        <p className="text-xs text-pbi-muted text-center">
          Clique em cada passo para marcá-lo como concluído.
          <span className="text-pbi-yellow ml-1">
            {Object.values(done).filter(Boolean).length}/{tutorial.steps.length} passos concluídos
          </span>
        </p>
      </div>
    </div>
  )
}

export default function Tutorials() {
  const [selected, setSelected] = useState(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todos')

  if (selected) {
    return <TutorialDetail tutorial={selected} onBack={() => setSelected(null)} />
  }

  const filtered = tutorials.filter(t => {
    const q = search.toLowerCase()
    const matchSearch = !search ||
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.tags?.some(tag => tag.includes(q))
    const matchCat = category === 'Todos' || t.category === category
    return matchSearch && matchCat
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Tutoriais</h1>
        <p className="section-subtitle">
          Guias completos do iniciante ao avançado, com instruções passo a passo em português.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {tutorialCategories.map(cat => {
          const col = categoryColor[cat]
          const count = tutorials.filter(t => t.category === cat).length
          return (
            <div key={cat} className="card text-center">
              <div className={`w-3 h-3 rounded-full ${col.dot} mx-auto mb-2`} />
              <div className="text-2xl font-bold text-white">{count}</div>
              <div className="text-pbi-muted text-xs">{cat}</div>
            </div>
          )
        })}
      </div>

      {/* Filters */}
      <div className="card space-y-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-pbi-muted" />
          <input
            className="w-full bg-pbi-darker border border-pbi-border rounded-lg pl-9 pr-4 py-2.5 text-white text-sm focus:outline-none focus:border-pbi-yellow"
            placeholder="Buscar tutoriais..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {['Todos', ...tutorialCategories].map(cat => (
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
      </div>

      {/* Tutorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(tutorial => {
          const col = categoryColor[tutorial.category] || categoryColor.Iniciante
          return (
            <div
              key={tutorial.id}
              onClick={() => setSelected(tutorial)}
              className="card border border-pbi-border hover:border-pbi-yellow/40 cursor-pointer group transition-all hover:scale-[1.01]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-pbi-yellow/10 border border-pbi-yellow/30 rounded-xl flex items-center justify-center">
                  <GraduationCap size={18} className="text-pbi-yellow" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`badge border text-xs ${col.badge}`}>{tutorial.category}</span>
                    <span className="flex items-center gap-1 text-pbi-muted text-xs">
                      <Clock size={10} /> {tutorial.duration}
                    </span>
                    <span className="badge bg-pbi-darker border border-pbi-border text-pbi-muted text-xs">
                      {tutorial.steps.length} passos
                    </span>
                  </div>
                  <h3 className="font-semibold text-white text-sm group-hover:text-pbi-yellow transition-colors">
                    {tutorial.title}
                  </h3>
                  <p className="text-pbi-muted text-xs mt-1 leading-relaxed">{tutorial.description}</p>
                </div>
                <ChevronRight size={16} className="text-pbi-muted flex-shrink-0 mt-1 group-hover:text-pbi-yellow transition-colors" />
              </div>

              {tutorial.tags && (
                <div className="flex flex-wrap gap-1 mt-3">
                  {tutorial.tags.slice(0, 4).map(tag => (
                    <span key={tag} className="badge bg-pbi-darker border border-pbi-border text-pbi-muted text-xs">{tag}</span>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <BookOpen size={40} className="text-pbi-border mx-auto mb-3" />
          <p className="text-pbi-muted">Nenhum tutorial encontrado para "{search}"</p>
        </div>
      )}
    </div>
  )
}

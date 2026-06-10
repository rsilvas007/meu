import React from 'react'
import { Link } from 'react-router-dom'
import {
  Upload, Code2, Wrench, BookMarked, Library,
  GraduationCap, MessageSquare, ArrowRight, Zap,
  BarChart3, TrendingUp, Database, Star
} from 'lucide-react'

const quickActions = [
  {
    to: '/upload',
    icon: Upload,
    color: 'text-pbi-yellow',
    bg: 'bg-pbi-yellow/10 border-pbi-yellow/30',
    title: 'Upload & Análise',
    desc: 'Faça upload de CSV, Excel, JSON e receba sugestões automáticas de medidas e transformações.',
  },
  {
    to: '/dax',
    icon: Code2,
    color: 'text-pbi-blue',
    bg: 'bg-pbi-blue/10 border-pbi-blue/30',
    title: 'DAX Builder',
    desc: 'Gere fórmulas DAX para medidas, colunas calculadas e tabelas com explicações detalhadas.',
  },
  {
    to: '/mquery',
    icon: Wrench,
    color: 'text-green-400',
    bg: 'bg-green-400/10 border-green-400/30',
    title: 'M Query Builder',
    desc: 'Crie transformações Power Query (M) com gerador visual e instruções passo a passo.',
  },
  {
    to: '/measures',
    icon: BookMarked,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10 border-purple-400/30',
    title: 'Biblioteca de Medidas',
    desc: '30+ medidas prontas organizadas por categoria: Financeiro, Vendas, RH, Time Intelligence.',
  },
  {
    to: '/functions',
    icon: Library,
    color: 'text-orange-400',
    bg: 'bg-orange-400/10 border-orange-400/30',
    title: 'Referência de Funções',
    desc: '100+ funções DAX e 50+ funções M com sintaxe, exemplos e casos de uso.',
  },
  {
    to: '/tutorials',
    icon: GraduationCap,
    color: 'text-pink-400',
    bg: 'bg-pink-400/10 border-pink-400/30',
    title: 'Tutoriais',
    desc: 'Guias do iniciante ao avançado: primeiro relatório, Time Intelligence, modelagem e mais.',
  },
  {
    to: '/chat',
    icon: MessageSquare,
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10 border-cyan-400/30',
    title: 'Consultor Chat',
    desc: 'Tire dúvidas sobre DAX, M, modelagem e boas práticas com respostas detalhadas.',
  },
]

const stats = [
  { label: 'Funções DAX', value: '100+', icon: Code2, color: 'text-pbi-yellow' },
  { label: 'Funções M', value: '50+', icon: Wrench, color: 'text-pbi-blue' },
  { label: 'Medidas Prontas', value: '30+', icon: BookMarked, color: 'text-green-400' },
  { label: 'Tutoriais', value: '8+', icon: GraduationCap, color: 'text-purple-400' },
]

const highlights = [
  { icon: TrendingUp, text: 'Análise automática de colunas e tipos de dados' },
  { icon: Zap, text: 'Geração inteligente de medidas DAX com base nos seus dados' },
  { icon: Database, text: 'Sugestões de transformações Power Query (M)' },
  { icon: Star, text: 'Instruções passo a passo em português para cada ação' },
]

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="card bg-gradient-to-br from-pbi-darker to-pbi-card border-pbi-yellow/30">
        <div className="flex items-start gap-6">
          <div className="flex-shrink-0 w-16 h-16 bg-pbi-yellow rounded-2xl flex items-center justify-center shadow-lg shadow-pbi-yellow/20">
            <BarChart3 size={32} className="text-gray-900" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white mb-2">
              Bem-vindo ao <span className="text-pbi-yellow">PowerBI Assistant</span>
            </h1>
            <p className="text-pbi-muted text-base leading-relaxed max-w-3xl">
              Seu consultor inteligente para Power BI. Faça upload dos seus dados, receba análises automáticas,
              gere fórmulas DAX e transformações M, e aprenda com tutoriais completos — tudo em português.
            </p>
            <div className="flex flex-wrap gap-3 mt-4">
              <Link to="/upload" className="btn-primary">
                <Upload size={16} /> Começar com Upload
              </Link>
              <Link to="/tutorials" className="btn-secondary">
                <GraduationCap size={16} /> Ver Tutoriais
              </Link>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-6 border-t border-pbi-border">
          {highlights.map((h, i) => (
            <div key={i} className="flex items-center gap-3 text-sm text-pbi-muted">
              <h.icon size={16} className="text-pbi-yellow flex-shrink-0" />
              <span>{h.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="card text-center">
            <s.icon size={24} className={`${s.color} mx-auto mb-2`} />
            <div className={`text-3xl font-bold ${s.color} mb-1`}>{s.value}</div>
            <div className="text-pbi-muted text-xs">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="section-title">Acesso Rápido</h2>
        <p className="section-subtitle">Escolha uma ferramenta para começar</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className={`card border ${action.bg} hover:scale-[1.02] transition-all duration-200 group cursor-pointer`}
            >
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${action.bg} flex items-center justify-center`}>
                  <action.icon size={20} className={action.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-white text-sm">{action.title}</h3>
                    <ArrowRight size={14} className={`${action.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                  </div>
                  <p className="text-pbi-muted text-xs leading-relaxed">{action.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Getting Started */}
      <div className="card">
        <h2 className="section-title">Como Começar</h2>
        <p className="section-subtitle">Siga estes passos para aproveitar ao máximo o PowerBI Assistant</p>
        <div className="space-y-4">
          {[
            { n: 1, title: 'Faça upload dos seus dados', desc: 'Vá para "Upload de Dados" e carregue um arquivo CSV, Excel ou JSON. O assistente analisará automaticamente as colunas.', to: '/upload', color: 'bg-pbi-yellow' },
            { n: 2, title: 'Revise as sugestões geradas', desc: 'Você receberá sugestões de medidas DAX, colunas calculadas e transformações M, cada uma com código pronto para usar.', to: '/upload', color: 'bg-pbi-blue' },
            { n: 3, title: 'Siga as instruções passo a passo', desc: 'Cada sugestão inclui instruções detalhadas de como aplicar no Power BI Desktop, do início ao fim.', to: '/tutorials', color: 'bg-green-400' },
            { n: 4, title: 'Explore a biblioteca de funções', desc: 'Use a Referência de Funções para entender qualquer função DAX ou M em profundidade.', to: '/functions', color: 'bg-purple-400' },
          ].map((step) => (
            <div key={step.n} className="step-item">
              <div className={`step-number ${step.color === 'bg-pbi-yellow' ? '' : ''}`} style={{ background: step.color.replace('bg-', '') === 'pbi-yellow' ? '#F2C811' : step.color.includes('blue') ? '#00B0F0' : step.color.includes('green') ? '#4ade80' : '#a855f7' }}>
                {step.n}
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm mb-1">{step.title}</h3>
                <p className="text-pbi-muted text-xs leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

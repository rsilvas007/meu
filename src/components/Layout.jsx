import React, { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Upload, Code2, Wrench, BookMarked,
  Library, GraduationCap, MessageSquare, Menu, X,
  ChevronRight, Zap, BarChart3
} from 'lucide-react'

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Início', exact: true },
  { path: '/upload', icon: Upload, label: 'Upload de Dados' },
  { path: '/dax', icon: Code2, label: 'DAX Builder' },
  { path: '/mquery', icon: Wrench, label: 'M Query Builder' },
  { path: '/measures', icon: BookMarked, label: 'Biblioteca de Medidas' },
  { path: '/functions', icon: Library, label: 'Referência de Funções' },
  { path: '/tutorials', icon: GraduationCap, label: 'Tutoriais' },
  { path: '/chat', icon: MessageSquare, label: 'Consultor Chat' },
]

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()

  return (
    <div className="flex h-screen overflow-hidden bg-pbi-dark">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-pbi-sidebar border-r border-pbi-border flex flex-col transition-all duration-300 flex-shrink-0`}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-pbi-border">
          <div className="flex-shrink-0 w-9 h-9 bg-pbi-yellow rounded-lg flex items-center justify-center">
            <BarChart3 size={20} className="text-gray-900" />
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <div className="text-white font-bold text-sm leading-tight">PowerBI</div>
              <div className="text-pbi-yellow text-xs font-semibold">Assistant</div>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto text-pbi-muted hover:text-white transition-colors p-1 rounded"
          >
            {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = item.exact
              ? location.pathname === item.path
              : location.pathname.startsWith(item.path)
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
                title={!sidebarOpen ? item.label : undefined}
              >
                <Icon size={18} className="flex-shrink-0" />
                {sidebarOpen && <span className="truncate">{item.label}</span>}
                {sidebarOpen && isActive && <ChevronRight size={14} className="ml-auto text-pbi-yellow" />}
              </NavLink>
            )
          })}
        </nav>

        {/* Footer */}
        {sidebarOpen && (
          <div className="p-4 border-t border-pbi-border">
            <div className="flex items-center gap-2 text-xs text-pbi-muted">
              <Zap size={12} className="text-pbi-yellow" />
              <span>v1.0.0 — Power BI Assistant</span>
            </div>
          </div>
        )}
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-pbi-sidebar border-b border-pbi-border px-6 py-4 flex items-center justify-between flex-shrink-0">
          <div>
            <h1 className="text-white font-semibold text-sm">
              {navItems.find(n => n.exact
                ? location.pathname === n.path
                : location.pathname.startsWith(n.path))?.label || 'Power BI Assistant'}
            </h1>
            <p className="text-pbi-muted text-xs">Consultor inteligente para Power BI</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="badge bg-pbi-yellow/20 text-pbi-yellow">
              <Zap size={10} className="mr-1" /> Pro
            </span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

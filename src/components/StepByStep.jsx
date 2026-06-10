import React, { useState } from 'react'
import { ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react'

export default function StepByStep({ steps, title = 'Como aplicar no Power BI' }) {
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState({})

  const toggle = (i) => setDone(prev => ({ ...prev, [i]: !prev[i] }))

  return (
    <div className="rounded-xl border border-pbi-blue/30 bg-blue-950/20 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-blue-950/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-pbi-blue/20 flex items-center justify-center">
            <CheckCircle2 size={14} className="text-pbi-blue" />
          </div>
          <span className="font-semibold text-white text-sm">{title}</span>
          <span className="badge bg-pbi-blue/20 text-pbi-blue">{steps.length} passos</span>
        </div>
        {open ? <ChevronUp size={16} className="text-pbi-muted" /> : <ChevronDown size={16} className="text-pbi-muted" />}
      </button>

      {open && (
        <div className="px-5 pb-5 space-y-3 border-t border-pbi-blue/20">
          <div className="pt-4 space-y-3">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`step-item cursor-pointer group ${done[i] ? 'opacity-60' : ''}`}
                onClick={() => toggle(i)}
              >
                <div className={`step-number flex-shrink-0 transition-colors ${done[i] ? 'bg-green-500 text-white' : 'bg-pbi-yellow text-gray-900'}`}>
                  {done[i] ? <CheckCircle2 size={14} /> : i + 1}
                </div>
                <div className="pt-1">
                  {typeof step === 'string' ? (
                    <p className={`text-sm leading-relaxed ${done[i] ? 'line-through text-pbi-muted' : 'text-pbi-text'}`}>
                      {step}
                    </p>
                  ) : (
                    <div>
                      <p className={`text-sm font-medium mb-1 ${done[i] ? 'line-through text-pbi-muted' : 'text-white'}`}>
                        {step.title}
                      </p>
                      {step.detail && (
                        <p className="text-xs text-pbi-muted leading-relaxed">{step.detail}</p>
                      )}
                      {step.code && (
                        <div className="mt-2 bg-gray-900 rounded p-2 font-mono text-xs text-green-300 border border-pbi-border">
                          {step.code}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-pbi-muted pt-2 border-t border-pbi-border">
            Clique em cada passo para marcá-lo como concluído.
          </p>
        </div>
      )}
    </div>
  )
}

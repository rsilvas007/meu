import React, { useState } from 'react'
import { BarChart3, AlertTriangle, CheckCircle, Hash, Calendar, Type, ToggleLeft } from 'lucide-react'

const typeIcon = {
  number: { Icon: Hash, color: 'text-pbi-blue', label: 'Número' },
  date: { Icon: Calendar, color: 'text-green-400', label: 'Data' },
  text: { Icon: Type, color: 'text-pbi-muted', label: 'Texto' },
  boolean: { Icon: ToggleLeft, color: 'text-purple-400', label: 'Booleano' },
}

export default function DataPreview({ parsedData, columnStats }) {
  const [showAllRows, setShowAllRows] = useState(false)
  const { headers, rows, totalRows, format } = parsedData

  const displayRows = showAllRows ? rows.slice(0, 100) : rows.slice(0, 10)

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total de Linhas', value: totalRows.toLocaleString('pt-BR'), icon: BarChart3, color: 'text-pbi-yellow' },
          { label: 'Total de Colunas', value: headers.length, icon: Hash, color: 'text-pbi-blue' },
          { label: 'Formato', value: format, icon: CheckCircle, color: 'text-green-400' },
          { label: 'Colunas Numéricas', value: columnStats.filter(c => c.type === 'number').length, icon: Hash, color: 'text-purple-400' },
        ].map((s, i) => (
          <div key={i} className="card">
            <s.icon size={18} className={`${s.color} mb-2`} />
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-pbi-muted text-xs mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Column Analysis */}
      <div className="card">
        <h3 className="font-semibold text-white mb-4">Análise de Colunas</h3>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Coluna</th>
                <th>Tipo Detectado</th>
                <th>Cardinalidade</th>
                <th>Valores Nulos</th>
                <th>Exemplos</th>
                <th>Papel Sugerido</th>
              </tr>
            </thead>
            <tbody>
              {columnStats.map((col) => {
                const tInfo = typeIcon[col.type] || typeIcon.text
                const Icon = tInfo.Icon
                const role = col.isPossibleKey
                  ? { label: 'Chave / ID', color: 'bg-pbi-yellow/20 text-pbi-yellow' }
                  : col.isPossibleMeasure
                  ? { label: 'Medida (fato)', color: 'bg-pbi-blue/20 text-pbi-blue' }
                  : col.isPossibleDate
                  ? { label: 'Dimensão de Tempo', color: 'bg-green-400/20 text-green-400' }
                  : col.isPossibleDimension
                  ? { label: 'Dimensão', color: 'bg-purple-400/20 text-purple-400' }
                  : { label: 'Atributo', color: 'bg-pbi-border text-pbi-muted' }

                return (
                  <tr key={col.name}>
                    <td className="font-mono text-xs text-white font-medium">{col.name}</td>
                    <td>
                      <span className={`flex items-center gap-1.5 text-xs ${tInfo.color}`}>
                        <Icon size={12} />
                        {tInfo.label}
                      </span>
                    </td>
                    <td>
                      <div className="text-xs">
                        <span className="text-white font-medium">{col.cardinality.toLocaleString('pt-BR')}</span>
                        <span className="text-pbi-muted ml-1">({col.cardinalityPercent}%)</span>
                      </div>
                    </td>
                    <td>
                      <div className="text-xs">
                        {col.nullCount > 0 ? (
                          <span className="flex items-center gap-1 text-orange-400">
                            <AlertTriangle size={10} />
                            {col.nullCount} ({col.nullPercent}%)
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-green-400">
                            <CheckCircle size={10} /> Nenhum
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="text-xs text-pbi-muted font-mono">
                      {col.sampleValues.slice(0, 3).map(String).join(', ')}
                    </td>
                    <td>
                      <span className={`badge text-xs ${role.color}`}>{role.label}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Data Preview Table */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white">
            Prévia dos Dados
            <span className="ml-2 text-pbi-muted text-xs font-normal">
              (mostrando {displayRows.length} de {totalRows.toLocaleString('pt-BR')} linhas)
            </span>
          </h3>
          {totalRows > 10 && (
            <button
              className="btn-secondary text-xs py-1.5 px-3"
              onClick={() => setShowAllRows(!showAllRows)}
            >
              {showAllRows ? 'Mostrar menos' : 'Mostrar mais'}
            </button>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                {headers.map((h) => (
                  <th key={h} className="whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayRows.map((row, i) => (
                <tr key={i}>
                  {headers.map((h) => (
                    <td key={h} className="text-xs whitespace-nowrap max-w-32 truncate" title={String(row[h] ?? '')}>
                      {String(row[h] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

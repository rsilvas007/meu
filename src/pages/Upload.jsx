import React, { useState } from 'react'
import { AlertCircle, CheckCircle, RotateCcw, BarChart3, Lightbulb } from 'lucide-react'
import FileUpload from '../components/FileUpload'
import DataPreview from '../components/DataPreview'
import SuggestionsPanel from '../components/SuggestionsPanel'
import { analyzeData } from '../utils/dataAnalyzer'

export default function Upload({ analysisData, setAnalysisData }) {
  const [error, setError] = useState(null)
  const [parsedFile, setParsedFile] = useState(null)
  const [activeTab, setActiveTab] = useState('preview')

  const handleDataParsed = (result, file) => {
    setError(null)
    const analysis = analyzeData(result.headers, result.rows)
    const enriched = { ...result, analysis, fileName: file.name, fileSize: file.size }
    setParsedFile(enriched)
    setAnalysisData(enriched)
    setActiveTab('preview')
  }

  const handleError = (msg) => {
    setError(msg)
    setParsedFile(null)
  }

  const reset = () => {
    setParsedFile(null)
    setAnalysisData(null)
    setError(null)
  }

  const data = parsedFile || analysisData

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Upload & Análise de Dados</h1>
        <p className="section-subtitle">
          Faça upload do seu arquivo para receber análise automática e sugestões de medidas DAX e transformações M.
        </p>
      </div>

      {!data && (
        <>
          {error && (
            <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400">
              <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Erro ao processar arquivo</p>
                <p className="text-xs mt-1 opacity-80">{error}</p>
              </div>
            </div>
          )}
          <FileUpload onDataParsed={handleDataParsed} onError={handleError} />
        </>
      )}

      {data && data.analysis && (
        <div className="space-y-6">
          {/* File Info */}
          <div className="flex items-center justify-between p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
            <div className="flex items-center gap-3">
              <CheckCircle size={20} className="text-green-400" />
              <div>
                <p className="text-white font-medium text-sm">{data.fileName}</p>
                <p className="text-pbi-muted text-xs">
                  {data.totalRows.toLocaleString('pt-BR')} linhas · {data.totalColumns} colunas · {data.format}
                  {data.fileSize && ` · ${(data.fileSize / 1024).toFixed(1)} KB`}
                </p>
              </div>
            </div>
            <button onClick={reset} className="btn-secondary text-xs py-1.5 px-3">
              <RotateCcw size={12} /> Novo Arquivo
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-pbi-darker rounded-lg p-1 w-fit">
            {[
              { key: 'preview', label: 'Prévia dos Dados', icon: BarChart3 },
              { key: 'suggestions', label: `Sugestões (${data.analysis.suggestions.length})`, icon: Lightbulb },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? 'bg-pbi-yellow text-gray-900'
                    : 'text-pbi-muted hover:text-white'
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'preview' && (
            <DataPreview parsedData={data} columnStats={data.analysis.columnStats} />
          )}

          {activeTab === 'suggestions' && (
            <SuggestionsPanel suggestions={data.analysis.suggestions} />
          )}
        </div>
      )}
    </div>
  )
}

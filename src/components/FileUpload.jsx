import React, { useCallback, useState } from 'react'
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react'
import { parseFile, SUPPORTED_FORMATS } from '../utils/fileParser'

export default function FileUpload({ onDataParsed, onError }) {
  const [isDragging, setIsDragging] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [fileName, setFileName] = useState(null)

  const handleFile = useCallback(async (file) => {
    setFileName(file.name)
    setIsLoading(true)
    try {
      const result = await parseFile(file)
      onDataParsed(result, file)
    } catch (err) {
      onError(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [onDataParsed, onError])

  const onDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer?.files?.[0]
    if (file) handleFile(file)
  }, [handleFile])

  const onInputChange = (e) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const formatsByCategory = SUPPORTED_FORMATS.reduce((acc, f) => {
    if (!acc[f.category]) acc[f.category] = []
    acc[f.category].push(f)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={`border-2 border-dashed rounded-xl p-10 text-center transition-all duration-200 cursor-pointer ${
          isDragging
            ? 'border-pbi-yellow bg-pbi-yellow/5 scale-[1.01]'
            : 'border-pbi-border hover:border-pbi-yellow/50 hover:bg-pbi-card'
        }`}
        onClick={() => document.getElementById('file-input').click()}
      >
        <input
          id="file-input"
          type="file"
          className="hidden"
          accept=".csv,.xlsx,.xls,.json,.tsv"
          onChange={onInputChange}
        />

        {isLoading ? (
          <div className="space-y-3">
            <div className="w-12 h-12 border-4 border-pbi-yellow border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-white font-medium">Analisando {fileName}...</p>
            <p className="text-pbi-muted text-sm">Detectando colunas e tipos de dados</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="w-16 h-16 bg-pbi-yellow/10 border border-pbi-yellow/30 rounded-2xl flex items-center justify-center mx-auto">
              <Upload size={28} className="text-pbi-yellow" />
            </div>
            <div>
              <p className="text-white font-semibold text-lg">
                {isDragging ? 'Solte o arquivo aqui!' : 'Arraste e solte seu arquivo aqui'}
              </p>
              <p className="text-pbi-muted text-sm mt-1">ou clique para selecionar</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {['.csv', '.xlsx', '.xls', '.json', '.tsv'].map(ext => (
                <span key={ext} className="badge bg-pbi-border text-pbi-muted text-xs">{ext}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Supported Formats */}
      <div className="card">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <FileText size={16} className="text-pbi-yellow" />
          Formatos Suportados pelo Power BI Desktop (500+ conectores)
        </h3>
        <p className="text-pbi-muted text-xs mb-4">
          Os formatos abaixo podem ser importados diretamente no Power BI Desktop.
          Esta ferramenta analisa automaticamente CSV, Excel e JSON para gerar sugestões.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(formatsByCategory).map(([cat, formats]) => (
            <div key={cat}>
              <div className="text-pbi-yellow text-xs font-semibold uppercase tracking-wide mb-2">{cat}</div>
              <div className="space-y-1">
                {formats.map((f) => (
                  <div key={f.ext} className="flex items-center gap-2 text-xs text-pbi-muted">
                    <span>{f.icon}</span>
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-pbi-blue/10 border border-pbi-blue/30 rounded-lg flex items-start gap-2">
          <CheckCircle size={14} className="text-pbi-blue flex-shrink-0 mt-0.5" />
          <p className="text-xs text-pbi-muted">
            <strong className="text-pbi-blue">Dica:</strong> Para formatos não analisados aqui (XML, Access, SQL, etc.),
            acesse o Power BI Desktop e vá em <strong>Início → Obter Dados</strong> para ver todos os 500+ conectores disponíveis.
          </p>
        </div>
      </div>
    </div>
  )
}

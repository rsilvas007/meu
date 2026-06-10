import React, { useState } from 'react'
import { Code2, Play, BookOpen, Wand2 } from 'lucide-react'
import DAXCode from '../components/DAXCode'
import StepByStep from '../components/StepByStep'
import { generateDAXMeasure, generateDAXColumn, daxFunctionGroups, daxColumnTypes } from '../utils/daxGenerator'

const TABS = [
  { key: 'medidas', label: 'Gerar Medidas', icon: Play },
  { key: 'colunas', label: 'Gerar Colunas', icon: Wand2 },
  { key: 'exemplos', label: 'Exemplos', icon: BookOpen },
]

const MEASURE_STEPS_TEMPLATE = [
  'Abra o Power BI Desktop',
  'No painel "Campos" (direita), clique com botão direito na sua tabela',
  'Selecione "Nova Medida"',
  '⬇ Cole o código gerado abaixo no editor de fórmulas',
  'Pressione Enter para confirmar',
  'A medida aparecerá no painel de Campos com ícone de calculadora',
  'Arraste para um visual de Cartão, Gráfico ou Tabela para testar',
]

const COLUMN_STEPS_TEMPLATE = [
  'Abra o Power BI Desktop',
  'No painel "Campos", clique com botão direito na sua tabela',
  'Selecione "Nova Coluna"',
  '⬇ Cole o código gerado abaixo no editor de fórmulas',
  'Pressione Enter para confirmar',
  'A coluna aparecerá na tabela com ícone de colunas',
  'Você pode usar esta coluna no eixo X de gráficos ou em filtros',
]

const EXAMPLE_MEASURES = [
  {
    title: 'Percentual do Total',
    dax: `% do Total =
DIVIDE(
    [Receita Total],
    CALCULATE([Receita Total], ALL()),
    0
)`,
    desc: 'Percentual de cada item em relação ao total geral.',
  },
  {
    title: 'Crescimento YoY',
    dax: `Crescimento YoY% =
VAR Atual = [Receita Total]
VAR Anterior = CALCULATE([Receita Total], SAMEPERIODLASTYEAR(Calendario[Date]))
RETURN DIVIDE(Atual - Anterior, Anterior, BLANK())`,
    desc: 'Crescimento percentual em relação ao mesmo período do ano anterior.',
  },
  {
    title: 'Acumulado do Ano (YTD)',
    dax: `Receita YTD = TOTALYTD([Receita Total], Calendario[Date])`,
    desc: 'Soma acumulada desde o início do ano até a data selecionada.',
  },
  {
    title: 'Ranking por Categoria',
    dax: `Rank = RANKX(ALL(Produtos[Categoria]), [Receita Total], , DESC, Dense)`,
    desc: 'Classifica categorias por receita em ordem decrescente.',
  },
  {
    title: 'Meta Atingida?',
    dax: `Status Meta =
IF([Receita Total] >= [Meta],
    "✅ Atingida",
    "❌ Abaixo")`,
    desc: 'Indica se a meta foi atingida (requer medida Meta).',
  },
  {
    title: 'Vendas dos Últimos 30 Dias',
    dax: `Vendas 30D =
CALCULATE(
    [Receita Total],
    DATESINPERIOD(Calendario[Date], TODAY(), -30, DAY)
)`,
    desc: 'Soma das vendas nos últimos 30 dias a partir de hoje.',
  },
]

export default function DAXBuilder() {
  const [tab, setTab] = useState('medidas')
  const [measureForm, setMeasureForm] = useState({
    functionName: 'SUM',
    tableName: '',
    columnName: '',
    filterColumn: '',
    filterValue: '',
    measureName: '',
  })
  const [columnForm, setColumnForm] = useState({
    type: 'YEAR',
    tableName: '',
    columnName: '',
    columnName2: '',
    categoryName: '',
  })
  const [generated, setGenerated] = useState(null)
  const [generatedSteps, setGeneratedSteps] = useState([])

  const handleGenerateMeasure = () => {
    const result = generateDAXMeasure(measureForm)
    if (result) {
      setGenerated(result)
      setGeneratedSteps([
        ...MEASURE_STEPS_TEMPLATE.slice(0, 3),
        `Cole o código: ${result.code.split('\n')[0]}...`,
        ...MEASURE_STEPS_TEMPLATE.slice(4),
      ])
    }
  }

  const handleGenerateColumn = () => {
    const result = generateDAXColumn(columnForm)
    if (result) {
      setGenerated(result)
      setGeneratedSteps(COLUMN_STEPS_TEMPLATE)
    }
  }

  const inputClass = 'bg-pbi-darker border border-pbi-border rounded-lg px-3 py-2 text-white text-sm w-full focus:outline-none focus:border-pbi-yellow transition-colors'
  const labelClass = 'block text-xs text-pbi-muted mb-1 font-medium'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">DAX Builder</h1>
        <p className="section-subtitle">Gere fórmulas DAX com explicações e instruções passo a passo.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-pbi-darker rounded-lg p-1 w-fit">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => { setTab(t.key); setGenerated(null) }}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              tab === t.key ? 'bg-pbi-yellow text-gray-900' : 'text-pbi-muted hover:text-white'
            }`}
          >
            <t.icon size={14} />
            {t.label}
          </button>
        ))}
      </div>

      {/* Medidas Tab */}
      {tab === 'medidas' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card space-y-4">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <Code2 size={16} className="text-pbi-yellow" />
              Configurar Medida
            </h3>

            <div>
              <label className={labelClass}>Função DAX</label>
              <select
                className={inputClass}
                value={measureForm.functionName}
                onChange={e => setMeasureForm(f => ({ ...f, functionName: e.target.value }))}
              >
                {daxFunctionGroups.map(group => (
                  <optgroup key={group.group} label={group.group}>
                    {group.functions.map(fn => (
                      <option key={fn} value={fn}>{fn}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Nome da Tabela</label>
                <input
                  className={inputClass}
                  placeholder="ex: Vendas"
                  value={measureForm.tableName}
                  onChange={e => setMeasureForm(f => ({ ...f, tableName: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelClass}>Nome da Coluna</label>
                <input
                  className={inputClass}
                  placeholder="ex: Valor"
                  value={measureForm.columnName}
                  onChange={e => setMeasureForm(f => ({ ...f, columnName: e.target.value }))}
                />
              </div>
            </div>

            {measureForm.functionName === 'CALCULATE_FILTER' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Coluna de Filtro</label>
                  <input
                    className={inputClass}
                    placeholder="ex: Estado"
                    value={measureForm.filterColumn}
                    onChange={e => setMeasureForm(f => ({ ...f, filterColumn: e.target.value }))}
                  />
                </div>
                <div>
                  <label className={labelClass}>Valor do Filtro</label>
                  <input
                    className={inputClass}
                    placeholder='ex: "SP"'
                    value={measureForm.filterValue}
                    onChange={e => setMeasureForm(f => ({ ...f, filterValue: e.target.value }))}
                  />
                </div>
              </div>
            )}

            <div>
              <label className={labelClass}>Nome da Medida (opcional)</label>
              <input
                className={inputClass}
                placeholder="ex: Receita Total"
                value={measureForm.measureName}
                onChange={e => setMeasureForm(f => ({ ...f, measureName: e.target.value }))}
              />
            </div>

            <button className="btn-primary w-full justify-center" onClick={handleGenerateMeasure}>
              <Play size={14} /> Gerar Medida DAX
            </button>
          </div>

          <div className="space-y-4">
            {generated ? (
              <>
                <div className="card">
                  <h3 className="font-semibold text-white mb-1">{generated.name}</h3>
                  <p className="text-pbi-muted text-xs mb-3">{generated.description}</p>
                  <DAXCode code={generated.code} title={generated.name} />
                </div>
                <StepByStep steps={generatedSteps} />
              </>
            ) : (
              <div className="card flex flex-col items-center justify-center py-16 text-center">
                <Code2 size={40} className="text-pbi-border mb-3" />
                <p className="text-pbi-muted text-sm">Configure os parâmetros e clique em "Gerar Medida DAX"</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Colunas Tab */}
      {tab === 'colunas' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card space-y-4">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <Wand2 size={16} className="text-pbi-yellow" />
              Configurar Coluna Calculada
            </h3>

            <div>
              <label className={labelClass}>Tipo de Transformação</label>
              <select
                className={inputClass}
                value={columnForm.type}
                onChange={e => setColumnForm(f => ({ ...f, type: e.target.value }))}
              >
                {daxColumnTypes.map(t => (
                  <option key={t.type} value={t.type}>{t.label} — {t.desc}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Nome da Tabela</label>
                <input
                  className={inputClass}
                  placeholder="ex: Vendas"
                  value={columnForm.tableName}
                  onChange={e => setColumnForm(f => ({ ...f, tableName: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelClass}>Nome da Coluna</label>
                <input
                  className={inputClass}
                  placeholder="ex: DataVenda"
                  value={columnForm.columnName}
                  onChange={e => setColumnForm(f => ({ ...f, columnName: e.target.value }))}
                />
              </div>
            </div>

            {['CONCAT', 'RELATED'].includes(columnForm.type) && (
              <div>
                <label className={labelClass}>Segunda Coluna / Tabela Relacionada</label>
                <input
                  className={inputClass}
                  placeholder="ex: Sobrenome ou Produtos"
                  value={columnForm.columnName2}
                  onChange={e => setColumnForm(f => ({ ...f, columnName2: e.target.value }))}
                />
              </div>
            )}

            {columnForm.type === 'RELATED' && (
              <div>
                <label className={labelClass}>Campo a Trazer</label>
                <input
                  className={inputClass}
                  placeholder="ex: Categoria"
                  value={columnForm.categoryName}
                  onChange={e => setColumnForm(f => ({ ...f, categoryName: e.target.value }))}
                />
              </div>
            )}

            <button className="btn-primary w-full justify-center" onClick={handleGenerateColumn}>
              <Wand2 size={14} /> Gerar Coluna Calculada
            </button>
          </div>

          <div className="space-y-4">
            {generated ? (
              <>
                <div className="card">
                  <h3 className="font-semibold text-white mb-1">{generated.name}</h3>
                  <p className="text-pbi-muted text-xs mb-3">{generated.description}</p>
                  <DAXCode code={generated.code} title={generated.name} />
                </div>
                <StepByStep steps={COLUMN_STEPS_TEMPLATE} />
              </>
            ) : (
              <div className="card flex flex-col items-center justify-center py-16 text-center">
                <Wand2 size={40} className="text-pbi-border mb-3" />
                <p className="text-pbi-muted text-sm">Configure os parâmetros e clique em "Gerar Coluna Calculada"</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Exemplos Tab */}
      {tab === 'exemplos' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {EXAMPLE_MEASURES.map((ex, i) => (
            <div key={i} className="card space-y-3">
              <div>
                <h3 className="font-semibold text-white text-sm">{ex.title}</h3>
                <p className="text-pbi-muted text-xs">{ex.desc}</p>
              </div>
              <DAXCode code={ex.dax} />
              <StepByStep steps={MEASURE_STEPS_TEMPLATE} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

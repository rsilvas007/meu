import React, { useState } from 'react'
import { Wrench, Play, BookOpen } from 'lucide-react'
import DAXCode from '../components/DAXCode'
import StepByStep from '../components/StepByStep'

const transformations = [
  {
    id: 'filter-rows',
    title: 'Filtrar Linhas',
    category: 'Filtro',
    desc: 'Manter apenas linhas que atendem a uma condição.',
    fields: [
      { key: 'column', label: 'Nome da Coluna', placeholder: 'ex: Status' },
      { key: 'operator', label: 'Operador', type: 'select', options: ['= (igual)', '> (maior)', '< (menor)', '>= (maior ou igual)', '<= (menor ou igual)', '<> (diferente)', 'Text.Contains'] },
      { key: 'value', label: 'Valor', placeholder: 'ex: "Ativo"' },
    ],
    generate: (f) => ({
      code: `= Table.SelectRows(Source, each [${f.column || 'Coluna'}] ${f.operator?.split(' ')[0] || '='} ${f.value || '"Valor"'})`,
      steps: [
        'Abra o Power BI Desktop',
        'Clique em "Transformar Dados" para abrir o Power Query',
        'Selecione a consulta (tabela) que deseja transformar',
        `Clique na seta de filtro no cabeçalho da coluna "${f.column}"`,
        'Escolha o filtro desejado ou use "Filtros de Texto/Número"',
        'Configure a condição e clique em OK',
        'Um novo passo "Linhas Filtradas" aparecerá em "Etapas Aplicadas"',
        'Clique em "Fechar e Aplicar" quando terminar',
      ],
    }),
  },
  {
    id: 'remove-columns',
    title: 'Remover Colunas',
    category: 'Estrutura',
    desc: 'Remover colunas desnecessárias da tabela.',
    fields: [
      { key: 'columns', label: 'Colunas a Remover (separadas por vírgula)', placeholder: 'ex: ColunaA, ColunaB, ColunaC' },
    ],
    generate: (f) => {
      const cols = (f.columns || 'Coluna1').split(',').map(c => `"${c.trim()}"`).join(', ')
      return {
        code: `= Table.RemoveColumns(Source, {${cols}})`,
        steps: [
          'No Power Query, selecione as colunas a remover (Ctrl+clique para múltiplas)',
          'Clique com botão direito no cabeçalho das colunas selecionadas',
          'Escolha "Remover Colunas"',
          'As colunas serão removidas e um passo "Colunas Removidas" será adicionado',
          'Alternativa: selecione as colunas que QUER MANTER e escolha "Remover Outras Colunas"',
        ],
      }
    },
  },
  {
    id: 'rename-columns',
    title: 'Renomear Colunas',
    category: 'Estrutura',
    desc: 'Renomear uma ou mais colunas para nomes mais claros.',
    fields: [
      { key: 'oldName', label: 'Nome Atual', placeholder: 'ex: col_vl' },
      { key: 'newName', label: 'Novo Nome', placeholder: 'ex: Valor Total' },
    ],
    generate: (f) => ({
      code: `= Table.RenameColumns(Source, {{"${f.oldName || 'NomeAntigo'}", "${f.newName || 'NomeNovo'}"}})`,
      steps: [
        'No Power Query, dê duplo clique no cabeçalho da coluna',
        'Digite o novo nome',
        'Pressione Enter',
        'O passo "Colunas Renomeadas" aparecerá em "Etapas Aplicadas"',
        'Para renomear múltiplas: Transformar → Renomear (ou edite no Editor Avançado)',
      ],
    }),
  },
  {
    id: 'change-type',
    title: 'Alterar Tipo de Dados',
    category: 'Tipo',
    desc: 'Converter o tipo de uma coluna (texto, número, data, etc.).',
    fields: [
      { key: 'column', label: 'Nome da Coluna', placeholder: 'ex: DataVenda' },
      { key: 'type', label: 'Novo Tipo', type: 'select', options: ['type date', 'type datetime', 'type number', 'type text', 'type logical', 'Int64.Type', 'Currency.Type', 'Percentage.Type'] },
    ],
    generate: (f) => ({
      code: `= Table.TransformColumnTypes(Source, {{"${f.column || 'Coluna'}", ${f.type || 'type date'}}})`,
      steps: [
        'No Power Query, clique no ícone de tipo no cabeçalho da coluna (ABC, 123, etc.)',
        `Selecione "${f.type || 'Date'}" na lista de tipos`,
        'Confirme a conversão se solicitado',
        'O passo "Tipo Alterado" aparecerá em Etapas Aplicadas',
        'Atenção: se houver erros de conversão, verifique o formato dos dados originais',
      ],
    }),
  },
  {
    id: 'add-column',
    title: 'Adicionar Coluna Calculada',
    category: 'Coluna',
    desc: 'Adicionar uma nova coluna com uma expressão M.',
    fields: [
      { key: 'name', label: 'Nome da Nova Coluna', placeholder: 'ex: Receita' },
      { key: 'expression', label: 'Expressão M', placeholder: 'ex: [Quantidade] * [Preco]' },
    ],
    generate: (f) => ({
      code: `= Table.AddColumn(Source, "${f.name || 'NovaColuna'}", each ${f.expression || '[Col1] * [Col2]'})`,
      steps: [
        'No Power Query, clique em "Adicionar Coluna" no menu superior',
        'Selecione "Coluna Personalizada"',
        `Digite "${f.name || 'NovaColuna'}" como nome da coluna`,
        `No editor de fórmula, digite: ${f.expression || '[Quantidade] * [Preco]'}`,
        'Clique em OK',
        'A nova coluna aparecerá no final da tabela',
        'Defina o tipo correto clicando no ícone de tipo no cabeçalho',
      ],
    }),
  },
  {
    id: 'group-by',
    title: 'Agrupar Por (Group By)',
    category: 'Agregação',
    desc: 'Agrupar linhas e calcular agregações (soma, média, contagem).',
    fields: [
      { key: 'groupCol', label: 'Coluna de Agrupamento', placeholder: 'ex: Produto' },
      { key: 'aggCol', label: 'Coluna a Agregar', placeholder: 'ex: Valor' },
      { key: 'aggFunc', label: 'Função de Agregação', type: 'select', options: ['List.Sum', 'List.Average', 'List.Min', 'List.Max', 'List.Count', 'List.Median'] },
      { key: 'resultName', label: 'Nome do Resultado', placeholder: 'ex: TotalVendas' },
    ],
    generate: (f) => ({
      code: `= Table.Group(
    Source,
    {"${f.groupCol || 'Produto'}"},
    {
        {"${f.resultName || 'Total'}", each ${f.aggFunc || 'List.Sum'}([${f.aggCol || 'Valor'}]), type number},
        {"Contagem", each Table.RowCount(_), type number}
    }
)`,
      steps: [
        'No Power Query, clique em "Transformar" > "Agrupar Por"',
        `Selecione a coluna "${f.groupCol}" para agrupar`,
        'Em "Novas Colunas de Coluna", configure a agregação:',
        `  • Nome: "${f.resultName || 'Total'}"`,
        `  • Operação: ${f.aggFunc === 'List.Sum' ? 'Soma' : f.aggFunc === 'List.Average' ? 'Média' : 'Contagem de Linhas'}`,
        `  • Coluna: "${f.aggCol}"`,
        'Clique em OK para aplicar o agrupamento',
      ],
    }),
  },
  {
    id: 'pivot',
    title: 'Pivotar Coluna (Pivot)',
    category: 'Estrutura',
    desc: 'Transformar valores únicos de uma coluna em colunas separadas.',
    fields: [
      { key: 'attributeCol', label: 'Coluna de Atributos (a pivotar)', placeholder: 'ex: Mês' },
      { key: 'valueCol', label: 'Coluna de Valores', placeholder: 'ex: Valor' },
    ],
    generate: (f) => ({
      code: `= Table.Pivot(
    Source,
    List.Distinct(Source[${f.attributeCol || 'Mês'}]),
    "${f.attributeCol || 'Mês'}",
    "${f.valueCol || 'Valor'}",
    List.Sum
)`,
      steps: [
        'No Power Query, selecione a coluna com os valores a se tornarem cabeçalhos',
        `Selecione a coluna "${f.attributeCol}"`,
        'Clique em "Transformar" > "Coluna Dinâmica"',
        `Selecione "${f.valueCol}" como a coluna de valores`,
        'Escolha a função de agregação (Soma, Média, etc.)',
        'Clique em OK',
        'Cada valor único da coluna pivotada se tornará uma coluna',
      ],
    }),
  },
  {
    id: 'unpivot',
    title: 'Despivotar Colunas (Unpivot)',
    category: 'Estrutura',
    desc: 'Transformar colunas em linhas (operação inversa do pivot).',
    fields: [
      { key: 'columns', label: 'Colunas a Despivotar (separadas por vírgula)', placeholder: 'ex: Jan, Fev, Mar, Abr' },
      { key: 'attrName', label: 'Nome da Coluna de Atributo', placeholder: 'ex: Mês' },
      { key: 'valueName', label: 'Nome da Coluna de Valor', placeholder: 'ex: Valor' },
    ],
    generate: (f) => {
      const cols = (f.columns || 'Jan, Fev').split(',').map(c => `"${c.trim()}"`).join(', ')
      return {
        code: `= Table.Unpivot(
    Source,
    {${cols}},
    "${f.attrName || 'Mês'}",
    "${f.valueName || 'Valor'}"
)`,
        steps: [
          'No Power Query, selecione as colunas que representam períodos/categorias (Ctrl+clique)',
          `Selecione: ${f.columns || 'Jan, Fev, Mar'}`,
          'Clique com botão direito nas colunas selecionadas',
          'Escolha "Transformar em Linhas (Unpivot Columns)"',
          'As colunas selecionadas se tornarão linhas',
          `Renomeie as colunas resultantes para "${f.attrName || 'Mês'}" e "${f.valueName || 'Valor'}"`,
        ],
      }
    },
  },
  {
    id: 'merge',
    title: 'Mesclar Consultas (Join)',
    category: 'Combinar',
    desc: 'Combinar duas consultas por uma coluna chave (equivalente a SQL JOIN).',
    fields: [
      { key: 'table1', label: 'Consulta Principal', placeholder: 'ex: Vendas' },
      { key: 'key1', label: 'Chave da Consulta Principal', placeholder: 'ex: ProdutoID' },
      { key: 'table2', label: 'Consulta a Mesclar', placeholder: 'ex: Produtos' },
      { key: 'key2', label: 'Chave da Segunda Consulta', placeholder: 'ex: ID' },
      { key: 'joinKind', label: 'Tipo de Junção', type: 'select', options: ['JoinKind.LeftOuter', 'JoinKind.Inner', 'JoinKind.RightOuter', 'JoinKind.FullOuter', 'JoinKind.LeftAnti'] },
    ],
    generate: (f) => ({
      code: `= Table.NestedJoin(
    ${f.table1 || 'Vendas'},
    "${f.key1 || 'ProdutoID'}",
    ${f.table2 || 'Produtos'},
    "${f.key2 || 'ID'}",
    "${f.table2 || 'Produtos'}",
    ${f.joinKind || 'JoinKind.LeftOuter'}
)`,
      steps: [
        'No Power Query, selecione a consulta principal',
        'Clique em "Combinar" > "Mesclar Consultas"',
        `Selecione a coluna chave "${f.key1}" da consulta principal`,
        `Selecione a segunda consulta "${f.table2}" no dropdown`,
        `Selecione a coluna chave "${f.key2}" da segunda consulta`,
        `Escolha o tipo de junção: ${f.joinKind?.replace('JoinKind.', '') || 'Left Outer'}`,
        'Clique em OK',
        'Expanda a coluna resultante clicando no ícone de expansão no cabeçalho',
        'Selecione as colunas que deseja trazer da segunda consulta',
      ],
    }),
  },
  {
    id: 'append',
    title: 'Acrescentar Consultas (Append)',
    category: 'Combinar',
    desc: 'Empilhar duas ou mais consultas com a mesma estrutura.',
    fields: [
      { key: 'table1', label: 'Primeira Consulta', placeholder: 'ex: Vendas2023' },
      { key: 'table2', label: 'Segunda Consulta', placeholder: 'ex: Vendas2024' },
    ],
    generate: (f) => ({
      code: `= Table.Combine({${f.table1 || 'Tabela1'}, ${f.table2 || 'Tabela2'}})`,
      steps: [
        'No Power Query, selecione uma das consultas',
        'Clique em "Combinar" > "Acrescentar Consultas"',
        `Selecione "${f.table2 || 'Tabela2'}" como segunda consulta`,
        'Para mais de 2 tabelas, escolha "Acrescentar Consultas como Novas"',
        'Clique em OK',
        'As tabelas serão empilhadas (as colunas com mesmo nome são combinadas)',
      ],
    }),
  },
  {
    id: 'replace-null',
    title: 'Substituir Valores Nulos',
    category: 'Limpeza',
    desc: 'Substituir valores nulos/vazios por um valor padrão.',
    fields: [
      { key: 'column', label: 'Coluna com Nulos', placeholder: 'ex: Valor' },
      { key: 'replacement', label: 'Valor de Substituição', placeholder: 'ex: 0' },
    ],
    generate: (f) => ({
      code: `= Table.ReplaceValue(
    Source,
    null,
    ${isNaN(f.replacement) ? `"${f.replacement || 'Desconhecido'}"` : (f.replacement || '0')},
    Replacer.ReplaceValue,
    {"${f.column || 'Coluna'}"}
)`,
      steps: [
        `No Power Query, selecione a coluna "${f.column}"`,
        'Clique em "Transformar" > "Substituir Valores"',
        'Deixe "Valor a Encontrar" em branco (ou null)',
        `Em "Substituir Por", digite: ${f.replacement || '0'}`,
        'Clique em OK',
      ],
    }),
  },
  {
    id: 'split-column',
    title: 'Dividir Coluna por Delimitador',
    category: 'Coluna',
    desc: 'Dividir uma coluna de texto em múltiplas colunas usando um separador.',
    fields: [
      { key: 'column', label: 'Coluna a Dividir', placeholder: 'ex: NomeCompleto' },
      { key: 'delimiter', label: 'Delimitador', placeholder: 'ex: (espaço) ou ; ou ,' },
    ],
    generate: (f) => ({
      code: `= Table.SplitColumn(
    Source,
    "${f.column || 'Coluna'}",
    Splitter.SplitTextByDelimiter("${f.delimiter || ' '}", QuoteStyle.Csv),
    {"${f.column || 'Coluna'}.1", "${f.column || 'Coluna'}.2"}
)`,
      steps: [
        `No Power Query, selecione a coluna "${f.column}"`,
        'Clique em "Transformar" > "Dividir Coluna" > "Por Delimitador"',
        `Selecione ou digite o delimitador: "${f.delimiter || ' '}"`,
        'Escolha se quer dividir em todas as ocorrências ou apenas na primeira/última',
        'Clique em OK',
        'Renomeie as novas colunas para nomes significativos',
      ],
    }),
  },
  {
    id: 'fill-down',
    title: 'Preencher para Baixo (Fill Down)',
    category: 'Limpeza',
    desc: 'Preencher células vazias com o último valor não-vazio acima.',
    fields: [
      { key: 'column', label: 'Coluna a Preencher', placeholder: 'ex: Categoria' },
    ],
    generate: (f) => ({
      code: `= Table.FillDown(Source, {"${f.column || 'Categoria'}"})`,
      steps: [
        `No Power Query, selecione a coluna "${f.column}"`,
        'Clique em "Transformar" > "Preencher" > "Para Baixo"',
        'Valores nulos serão preenchidos com o último valor não-nulo acima',
      ],
    }),
  },
]

export default function MQueryBuilder() {
  const [selectedId, setSelectedId] = useState(transformations[0].id)
  const [fields, setFields] = useState({})
  const [result, setResult] = useState(null)
  const [activeCategory, setActiveCategory] = useState('Todos')

  const selected = transformations.find(t => t.id === selectedId)
  const categories = ['Todos', ...new Set(transformations.map(t => t.category))]
  const filtered = activeCategory === 'Todos' ? transformations : transformations.filter(t => t.category === activeCategory)

  const handleGenerate = () => {
    if (selected) {
      const res = selected.generate(fields)
      setResult(res)
    }
  }

  const handleSelect = (id) => {
    setSelectedId(id)
    setFields({})
    setResult(null)
  }

  const inputClass = 'bg-pbi-darker border border-pbi-border rounded-lg px-3 py-2 text-white text-sm w-full focus:outline-none focus:border-pbi-yellow transition-colors'
  const labelClass = 'block text-xs text-pbi-muted mb-1 font-medium'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">M Query Builder</h1>
        <p className="section-subtitle">Gere transformações Power Query (M) com instruções passo a passo.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar: Transformation List */}
        <div className="card space-y-3">
          <h3 className="font-semibold text-white text-sm">Transformações Disponíveis</h3>
          <div className="flex flex-wrap gap-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`badge text-xs cursor-pointer transition-colors ${
                  activeCategory === cat ? 'bg-pbi-yellow text-gray-900' : 'bg-pbi-card border border-pbi-border text-pbi-muted hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="space-y-1 max-h-96 overflow-y-auto">
            {filtered.map(t => (
              <button
                key={t.id}
                onClick={() => handleSelect(t.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg transition-all text-sm ${
                  selectedId === t.id
                    ? 'bg-pbi-yellow/10 border border-pbi-yellow/30 text-pbi-yellow'
                    : 'text-pbi-muted hover:text-white hover:bg-slate-800'
                }`}
              >
                <div className="font-medium">{t.title}</div>
                <div className="text-xs opacity-70 truncate">{t.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Main: Configure and Generate */}
        <div className="lg:col-span-2 space-y-4">
          {selected && (
            <div className="card space-y-4">
              <div>
                <h3 className="font-semibold text-white">{selected.title}</h3>
                <p className="text-pbi-muted text-xs">{selected.desc}</p>
              </div>

              <div className="space-y-3">
                {selected.fields.map(f => (
                  <div key={f.key}>
                    <label className={labelClass}>{f.label}</label>
                    {f.type === 'select' ? (
                      <select
                        className={inputClass}
                        value={fields[f.key] || ''}
                        onChange={e => setFields(prev => ({ ...prev, [f.key]: e.target.value }))}
                      >
                        <option value="">Selecione...</option>
                        {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input
                        className={inputClass}
                        placeholder={f.placeholder}
                        value={fields[f.key] || ''}
                        onChange={e => setFields(prev => ({ ...prev, [f.key]: e.target.value }))}
                      />
                    )}
                  </div>
                ))}
              </div>

              <button className="btn-primary w-full justify-center" onClick={handleGenerate}>
                <Play size={14} /> Gerar Código M
              </button>
            </div>
          )}

          {result && (
            <div className="space-y-4">
              <div className="card space-y-3">
                <h3 className="font-semibold text-white text-sm">Código M Gerado</h3>
                <DAXCode code={result.code} language="m" />
                <div className="p-3 bg-pbi-yellow/10 border border-pbi-yellow/30 rounded-lg">
                  <p className="text-xs text-pbi-yellow font-medium mb-1">Como usar no Editor Avançado</p>
                  <p className="text-xs text-pbi-muted">
                    No Power Query, clique em "Exibir" → "Editor Avançado". Cole este código como um passo dentro da função let...in.
                    Substitua "Source" pelo nome do passo anterior.
                  </p>
                </div>
              </div>
              <StepByStep steps={result.steps} title="Como aplicar no Power Query" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

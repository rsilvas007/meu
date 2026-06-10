/**
 * Analyzes parsed data and returns column-level stats + Power BI suggestions
 */
export function analyzeData(headers, rows) {
  if (!headers.length || !rows.length) return null

  const columnStats = headers.map((col) => analyzeColumn(col, rows))
  const suggestions = generateSuggestions(columnStats, rows)

  return {
    columnStats,
    suggestions,
    totalRows: rows.length,
    totalColumns: headers.length,
  }
}

function analyzeColumn(col, rows) {
  const values = rows.map((r) => r[col])
  const nonNull = values.filter((v) => v !== null && v !== undefined && v !== '')
  const nullCount = values.length - nonNull.length
  const uniqueValues = [...new Set(nonNull.map(String))]
  const cardinality = uniqueValues.length

  // Detect type
  const type = detectType(nonNull)

  // Sample values (first 5 unique)
  const sampleValues = uniqueValues.slice(0, 5)

  // Numeric stats
  let min = null, max = null, avg = null
  if (type === 'number') {
    const nums = nonNull.map(Number).filter((n) => !isNaN(n))
    if (nums.length) {
      min = Math.min(...nums)
      max = Math.max(...nums)
      avg = nums.reduce((a, b) => a + b, 0) / nums.length
    }
  }

  return {
    name: col,
    type,
    totalValues: values.length,
    nonNullCount: nonNull.length,
    nullCount,
    nullPercent: Math.round((nullCount / values.length) * 100),
    cardinality,
    cardinalityPercent: Math.round((cardinality / nonNull.length) * 100) || 0,
    sampleValues,
    min,
    max,
    avg,
    isHighCardinality: cardinality > nonNull.length * 0.8,
    isLowCardinality: cardinality <= 20,
    isPossibleKey: cardinality === nonNull.length && nonNull.length > 0,
    isPossibleDate: type === 'date',
    isPossibleMeasure: type === 'number',
    isPossibleDimension: type === 'text' && cardinality < nonNull.length * 0.5,
  }
}

function detectType(values) {
  if (!values.length) return 'text'

  const sample = values.slice(0, 50).filter(Boolean)
  let numericCount = 0
  let dateCount = 0

  for (const v of sample) {
    const str = String(v).trim()

    // Check numeric
    const numStr = str.replace(/[R$%,.]/g, '').replace(',', '.')
    if (!isNaN(parseFloat(numStr)) && isFinite(numStr.replace(',', '.'))) {
      numericCount++
      continue
    }

    // Check date patterns
    const datePatterns = [
      /^\d{4}-\d{2}-\d{2}$/, // ISO
      /^\d{2}\/\d{2}\/\d{4}$/, // DD/MM/YYYY
      /^\d{2}-\d{2}-\d{4}$/, // DD-MM-YYYY
      /^\d{2}\/\d{2}\/\d{2}$/, // DD/MM/YY
      /^\d{4}\/\d{2}\/\d{2}$/, // YYYY/MM/DD
      /^\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}$/, // various
    ]
    if (datePatterns.some((p) => p.test(str))) {
      dateCount++
    }
  }

  const threshold = sample.length * 0.6
  if (numericCount >= threshold) return 'number'
  if (dateCount >= threshold) return 'date'

  // Check if boolean-like
  const boolValues = new Set(sample.map(s => String(s).toLowerCase()))
  const boolSet = new Set(['true', 'false', 'sim', 'não', 'yes', 'no', '1', '0', 'ativo', 'inativo', 's', 'n'])
  if ([...boolValues].every(v => boolSet.has(v))) return 'boolean'

  return 'text'
}

export function generateSuggestions(columnStats, rows) {
  const suggestions = []
  const tableName = 'Tabela'

  const numericCols = columnStats.filter((c) => c.type === 'number')
  const dateCols = columnStats.filter((c) => c.type === 'date')
  const textCols = columnStats.filter((c) => c.type === 'text')
  const possibleKeys = columnStats.filter((c) => c.isPossibleKey)

  // === DAX MEASURES ===

  // Sum measures for numeric columns
  numericCols.forEach((col) => {
    const name = suggestMeasureName(col.name, 'Total')
    suggestions.push({
      type: 'dax_measure',
      title: `Medida: ${name}`,
      description: `Soma total de ${col.name}`,
      code: `${name} = SUM(${tableName}[${col.name}])`,
      icon: 'sum',
      priority: 'high',
      steps: [
        'Abra o Power BI Desktop e importe seus dados',
        `Clique com botão direito na tabela no painel Campos`,
        'Selecione "Nova Medida"',
        `Cole: ${name} = SUM(${tableName}[${col.name}])`,
        'Pressione Enter',
        'Adicione a medida a um visual de Cartão',
      ],
    })

    if (col.min !== null) {
      const avgName = suggestMeasureName(col.name, 'Média')
      suggestions.push({
        type: 'dax_measure',
        title: `Medida: ${avgName}`,
        description: `Média de ${col.name}`,
        code: `${avgName} = AVERAGE(${tableName}[${col.name}])`,
        icon: 'average',
        priority: 'medium',
        steps: [
          'Nova Medida na tabela',
          `Cole: ${avgName} = AVERAGE(${tableName}[${col.name}])`,
          'Pressione Enter',
          'Formate com as casas decimais desejadas',
        ],
      })
    }
  })

  // Count distinct for key columns
  possibleKeys.forEach((col) => {
    suggestions.push({
      type: 'dax_measure',
      title: `Medida: Contagem de ${col.name}`,
      description: `Conta valores únicos de ${col.name}`,
      code: `Qtd ${col.name} = DISTINCTCOUNT(${tableName}[${col.name}])`,
      icon: 'count',
      priority: 'medium',
      steps: [
        'Nova Medida na tabela',
        `Cole: Qtd ${col.name} = DISTINCTCOUNT(${tableName}[${col.name}])`,
        'Pressione Enter',
      ],
    })
  })

  // Division measure if 2+ numeric columns
  if (numericCols.length >= 2) {
    const a = numericCols[0]
    const b = numericCols[1]
    suggestions.push({
      type: 'dax_measure',
      title: `Medida: Proporção ${a.name}/${b.name}`,
      description: `Divisão segura entre ${a.name} e ${b.name}`,
      code: `Prop ${a.name} = DIVIDE(SUM(${tableName}[${a.name}]), SUM(${tableName}[${b.name}]), 0)`,
      icon: 'divide',
      priority: 'medium',
      steps: [
        'Nova Medida na tabela',
        `Cole a fórmula acima`,
        'Pressione Enter',
        'Formate como Porcentagem se necessário',
      ],
    })
  }

  // === DAX CALCULATED COLUMNS ===

  // Date columns: extract year, month
  dateCols.forEach((col) => {
    suggestions.push({
      type: 'dax_column',
      title: `Coluna: Ano de ${col.name}`,
      description: `Extrai o ano de ${col.name}`,
      code: `Ano ${col.name} = YEAR(${tableName}[${col.name}])`,
      icon: 'calendar',
      priority: 'high',
      steps: [
        `Clique com botão direito na tabela > "Nova Coluna"`,
        `Cole: Ano ${col.name} = YEAR(${tableName}[${col.name}])`,
        'Pressione Enter',
        'Repita para Mês: Mês = MONTH(Tabela[' + col.name + '])',
      ],
    })

    suggestions.push({
      type: 'dax_column',
      title: `Coluna: Mês/Ano de ${col.name}`,
      description: `Rótulo de Mês/Ano formatado`,
      code: `MêsAno ${col.name} = FORMAT(${tableName}[${col.name}], "MMM YYYY")`,
      icon: 'calendar',
      priority: 'medium',
      steps: [
        `Nova Coluna na tabela`,
        `Cole: MêsAno ${col.name} = FORMAT(${tableName}[${col.name}], "MMM YYYY")`,
        'Pressione Enter',
        'Use esta coluna no eixo X de gráficos de linha temporal',
      ],
    })

    // Suggest calendar table
    suggestions.push({
      type: 'dax_table',
      title: `Tabela Calendário`,
      description: `Crie uma tabela de datas para usar Time Intelligence com ${col.name}`,
      code: `Calendario =
ADDCOLUMNS(
    CALENDAR(MIN(${tableName}[${col.name}]), MAX(${tableName}[${col.name}])),
    "Ano", YEAR([Date]),
    "Mês Num", MONTH([Date]),
    "Mês", FORMAT([Date], "MMMM"),
    "Mês Abrev", FORMAT([Date], "MMM"),
    "Trimestre", "Q" & CEILING(MONTH([Date]), 3) / 3,
    "Semana", WEEKNUM([Date]),
    "Dia Semana", WEEKDAY([Date], 2),
    "Dia Semana Nome", FORMAT([Date], "DDDD"),
    "Ano-Mês", FORMAT([Date], "YYYY-MM")
)`,
      icon: 'table',
      priority: 'high',
      steps: [
        'Vá em "Modelagem" > "Nova Tabela"',
        'Cole o código acima',
        'Pressione Enter',
        'Selecione a tabela Calendario no painel Campos',
        'Vá em "Ferramentas de Tabela" > "Marcar como Tabela de Datas"',
        'Selecione a coluna Date',
        'Crie um relacionamento: arraste Calendario[Date] até ' + tableName + '[' + col.name + ']',
      ],
    })
  })

  // Low cardinality text columns: suggest dimension analysis
  const dimCols = textCols.filter((c) => c.isLowCardinality && c.cardinality > 1)
  dimCols.forEach((col) => {
    suggestions.push({
      type: 'dax_measure',
      title: `Medida: Contagem por ${col.name}`,
      description: `Conta linhas segmentadas por ${col.name}`,
      code: `Contagem = COUNTROWS(${tableName})`,
      icon: 'filter',
      priority: 'low',
      steps: [
        'Nova Medida',
        `Cole: Contagem = COUNTROWS(${tableName})`,
        'Pressione Enter',
        `Adicione ${col.name} a um gráfico de barras e Contagem como valor`,
        'Isso mostrará a distribuição por ' + col.name,
      ],
    })
  })

  // === M TRANSFORMATIONS ===

  // Null handling
  const nullyCols = columnStats.filter((c) => c.nullPercent > 5)
  if (nullyCols.length) {
    suggestions.push({
      type: 'm_transform',
      title: `Power Query: Tratar Valores Nulos`,
      description: `${nullyCols.length} colunas com valores nulos detectados: ${nullyCols.map(c => c.name).join(', ')}`,
      code: `// Substitua valores nulos por um padrão
= Table.ReplaceValue(
    Source,
    null,
    0,                       // valor de substituição (use "" para texto)
    Replacer.ReplaceValue,
    {"${nullyCols[0].name}"} // lista de colunas
)`,
      icon: 'clean',
      priority: 'high',
      steps: [
        'Abra o Power Query: Início > Transformar Dados',
        `Selecione a coluna com nulos (${nullyCols[0].name})`,
        'Clique em "Transformar" > "Substituir Valores"',
        'Em "Valor a Encontrar" deixe em branco',
        'Em "Substituir Por" coloque 0 (para números) ou "Desconhecido" (para texto)',
        'Clique em OK',
      ],
    })
  }

  // Type change suggestions
  suggestions.push({
    type: 'm_transform',
    title: `Power Query: Corrigir Tipos de Dados`,
    description: `Certifique-se de que todas as colunas têm o tipo correto`,
    code: `// Defina tipos explicitamente
= Table.TransformColumnTypes(
    Source,
    {
${columnStats.map(c => `        {"${c.name}", type ${c.type === 'number' ? 'number' : c.type === 'date' ? 'date' : 'text'}}`).join(',\n')}
    }
)`,
    icon: 'transform',
    priority: 'high',
    steps: [
      'No Power Query, clique no ícone de tipo no cabeçalho de cada coluna',
      'Verifique e corrija:',
      ...columnStats.slice(0, 5).map(c => `  • ${c.name}: deve ser ${c.type === 'number' ? 'Número' : c.type === 'date' ? 'Data' : 'Texto'}`),
      'Se uma coluna de valor está como Texto, altere para Número Decimal',
      'Se uma data está como Texto, altere para Data',
    ],
  })

  // Remove duplicates if key column found
  if (possibleKeys.length) {
    suggestions.push({
      type: 'm_transform',
      title: `Power Query: Remover Duplicatas`,
      description: `Remova linhas duplicadas pela chave ${possibleKeys[0].name}`,
      code: `= Table.Distinct(Source, {"${possibleKeys[0].name}"})`,
      icon: 'filter',
      priority: 'medium',
      steps: [
        'No Power Query, selecione a coluna chave',
        'Clique em "Início" > "Remover Linhas" > "Remover Duplicatas"',
        'Ou use o Editor Avançado com Table.Distinct',
      ],
    })
  }

  return suggestions
}

function suggestMeasureName(colName, prefix) {
  // Clean up common patterns
  const clean = colName
    .replace(/[_-]/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b(total|sum|valor|value|amount|qty|quantity|count)\b/gi, '')
    .trim()
  return `${prefix} ${clean}`.trim()
}

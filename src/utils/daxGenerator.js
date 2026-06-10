/**
 * Generate DAX formulas based on user input and column information
 */

export function generateDAXMeasure({ functionName, tableName, columnName, filterColumn, filterValue, measureName }) {
  const table = tableName || 'Tabela'
  const col = columnName || 'Valor'
  const name = measureName || `${functionName} ${col}`

  const generators = {
    SUM: () => ({
      name,
      code: `${name} = SUM(${table}[${col}])`,
      description: `Soma todos os valores de ${col}.`,
    }),
    AVERAGE: () => ({
      name,
      code: `${name} = AVERAGE(${table}[${col}])`,
      description: `Calcula a média de ${col}.`,
    }),
    COUNT: () => ({
      name,
      code: `${name} = COUNT(${table}[${col}])`,
      description: `Conta os valores numéricos de ${col}.`,
    }),
    COUNTA: () => ({
      name,
      code: `${name} = COUNTA(${table}[${col}])`,
      description: `Conta valores não vazios de ${col}.`,
    }),
    COUNTROWS: () => ({
      name,
      code: `${name} = COUNTROWS(${table})`,
      description: `Conta o número de linhas da tabela ${table}.`,
    }),
    DISTINCTCOUNT: () => ({
      name,
      code: `${name} = DISTINCTCOUNT(${table}[${col}])`,
      description: `Conta valores únicos/distintos de ${col}.`,
    }),
    MIN: () => ({
      name,
      code: `${name} = MIN(${table}[${col}])`,
      description: `Retorna o menor valor de ${col}.`,
    }),
    MAX: () => ({
      name,
      code: `${name} = MAX(${table}[${col}])`,
      description: `Retorna o maior valor de ${col}.`,
    }),
    TOTALYTD: () => ({
      name,
      code: `${name} = TOTALYTD(SUM(${table}[${col}]), Calendario[Date])`,
      description: `Acumulado do ano (YTD) de ${col}.`,
    }),
    TOTALQTD: () => ({
      name,
      code: `${name} = TOTALQTD(SUM(${table}[${col}]), Calendario[Date])`,
      description: `Acumulado do trimestre (QTD) de ${col}.`,
    }),
    TOTALMTD: () => ({
      name,
      code: `${name} = TOTALMTD(SUM(${table}[${col}]), Calendario[Date])`,
      description: `Acumulado do mês (MTD) de ${col}.`,
    }),
    SAMEPERIODLASTYEAR: () => ({
      name,
      code: `${name} = CALCULATE(SUM(${table}[${col}]), SAMEPERIODLASTYEAR(Calendario[Date]))`,
      description: `Valor de ${col} no mesmo período do ano anterior.`,
    }),
    PREVIOUSMONTH: () => ({
      name,
      code: `${name} = CALCULATE(SUM(${table}[${col}]), PREVIOUSMONTH(Calendario[Date]))`,
      description: `Valor de ${col} no mês anterior.`,
    }),
    RANKX: () => ({
      name,
      code: `${name} = RANKX(ALL(${table}), SUM(${table}[${col}]), , DESC, Dense)`,
      description: `Ranking de ${col} em ordem decrescente.`,
    }),
    CALCULATE_FILTER: () => ({
      name,
      code: `${name} = CALCULATE(SUM(${table}[${col}]), ${filterColumn || 'Coluna'} = "${filterValue || 'Valor'}")`,
      description: `Soma de ${col} filtrada por ${filterColumn} = "${filterValue}".`,
    }),
    DIVIDE: () => ({
      name,
      code: `${name} = DIVIDE(SUM(${table}[${col}]), COUNTROWS(${table}), 0)`,
      description: `Valor médio de ${col} por linha (divisão segura).`,
    }),
    GROWTH: () => ({
      name: `${name} Crescimento %`,
      code: `${name} Crescimento % =
VAR Atual = SUM(${table}[${col}])
VAR Anterior = CALCULATE(SUM(${table}[${col}]), SAMEPERIODLASTYEAR(Calendario[Date]))
RETURN DIVIDE(Atual - Anterior, Anterior, BLANK())`,
      description: `Percentual de crescimento YoY de ${col}.`,
    }),
    RUNNING_TOTAL: () => ({
      name,
      code: `${name} Acumulado =
CALCULATE(
    SUM(${table}[${col}]),
    FILTER(
        ALL(Calendario[Date]),
        Calendario[Date] <= MAX(Calendario[Date])
    )
)`,
      description: `Total acumulado de ${col} ao longo do tempo.`,
    }),
    ROLLING_12M: () => ({
      name,
      code: `${name} Rolling 12M =
CALCULATE(
    SUM(${table}[${col}]),
    DATESINPERIOD(Calendario[Date], LASTDATE(Calendario[Date]), -12, MONTH)
)`,
      description: `Soma dos últimos 12 meses de ${col}.`,
    }),
  }

  const gen = generators[functionName]
  return gen ? gen() : null
}

export function generateDAXColumn({ type, tableName, columnName, columnName2, categoryName, steps }) {
  const table = tableName || 'Tabela'
  const col = columnName || 'Coluna'
  const col2 = columnName2 || 'Coluna2'

  const generators = {
    YEAR: () => ({
      name: `Ano ${col}`,
      code: `Ano ${col} = YEAR(${table}[${col}])`,
      description: `Extrai o ano de ${col}.`,
    }),
    MONTH: () => ({
      name: `Mês ${col}`,
      code: `Mês ${col} = MONTH(${table}[${col}])`,
      description: `Extrai o número do mês de ${col}.`,
    }),
    MONTH_NAME: () => ({
      name: `Nome Mês ${col}`,
      code: `Nome Mês ${col} = FORMAT(${table}[${col}], "MMMM YYYY")`,
      description: `Formata ${col} como "Mês Ano".`,
    }),
    QUARTER: () => ({
      name: `Trimestre ${col}`,
      code: `Trimestre ${col} = "Q" & CEILING(MONTH(${table}[${col}]), 3) / 3`,
      description: `Extrai o trimestre de ${col}.`,
    }),
    CONCAT: () => ({
      name: `${col} Completo`,
      code: `${col} Completo = ${table}[${col}] & " " & ${table}[${col2}]`,
      description: `Concatena ${col} e ${col2}.`,
    }),
    AGE: () => ({
      name: `Idade`,
      code: `Idade = DATEDIFF(${table}[${col}], TODAY(), YEAR)`,
      description: `Calcula a idade em anos a partir de ${col}.`,
    }),
    CATEGORY: () => ({
      name: `Categoria ${col}`,
      code: `Categoria ${col} =
SWITCH(
    TRUE(),
    ${table}[${col}] < 1000, "Baixo",
    ${table}[${col}] < 5000, "Médio",
    ${table}[${col}] < 20000, "Alto",
    "Premium"
)`,
      description: `Categoriza ${col} em faixas de valor.`,
    }),
    WEEKDAY: () => ({
      name: `Dia Semana ${col}`,
      code: `Dia Semana ${col} = FORMAT(${table}[${col}], "DDDD")`,
      description: `Retorna o nome do dia da semana de ${col}.`,
    }),
    RELATED: () => ({
      name: `${categoryName || 'Categoria'} Relacionada`,
      code: `${categoryName || 'Categoria'} = RELATED(${col2}[${categoryName || 'Nome'}])`,
      description: `Traz o campo ${categoryName} da tabela relacionada ${col2}.`,
    }),
  }

  const gen = generators[type]
  return gen ? gen() : null
}

export const daxFunctionGroups = [
  {
    group: 'Agregação',
    functions: ['SUM', 'AVERAGE', 'COUNT', 'COUNTA', 'COUNTROWS', 'DISTINCTCOUNT', 'MIN', 'MAX'],
  },
  {
    group: 'Inteligência de Tempo',
    functions: ['TOTALYTD', 'TOTALQTD', 'TOTALMTD', 'SAMEPERIODLASTYEAR', 'PREVIOUSMONTH', 'ROLLING_12M', 'GROWTH', 'RUNNING_TOTAL'],
  },
  {
    group: 'Filtro e Contexto',
    functions: ['CALCULATE_FILTER', 'RANKX', 'DIVIDE'],
  },
]

export const daxColumnTypes = [
  { type: 'YEAR', label: 'Extrair Ano', desc: 'Extrai o ano de uma data' },
  { type: 'MONTH', label: 'Extrair Mês (número)', desc: 'Extrai o número do mês' },
  { type: 'MONTH_NAME', label: 'Nome do Mês', desc: 'Formata como "Mês Ano"' },
  { type: 'QUARTER', label: 'Extrair Trimestre', desc: 'Retorna Q1, Q2, Q3 ou Q4' },
  { type: 'WEEKDAY', label: 'Dia da Semana', desc: 'Nome do dia da semana' },
  { type: 'AGE', label: 'Calcular Idade', desc: 'Diferença em anos até hoje' },
  { type: 'CONCAT', label: 'Concatenar Colunas', desc: 'Une duas colunas de texto' },
  { type: 'CATEGORY', label: 'Categorizar por Faixa', desc: 'Classifica em Baixo/Médio/Alto/Premium' },
  { type: 'RELATED', label: 'Trazer Coluna Relacionada', desc: 'RELATED de outra tabela' },
]

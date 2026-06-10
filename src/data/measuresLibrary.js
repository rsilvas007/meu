export const measuresLibrary = [
  // ===== FINANCEIRO =====
  {
    id: 'total-receita',
    name: 'Receita Total',
    category: 'Financeiro',
    difficulty: 'Iniciante',
    description: 'Soma total de todas as receitas no período selecionado.',
    dax: `Receita Total = SUM(Vendas[Valor])`,
    prerequisites: ['Tabela Vendas com coluna Valor numérica'],
    tags: ['receita', 'soma', 'básico'],
    steps: [
      'Abra o Power BI Desktop',
      'Na barra "Campos", clique com botão direito na tabela "Vendas"',
      'Selecione "Nova Medida"',
      'Cole o código: Receita Total = SUM(Vendas[Valor])',
      'Pressione Enter',
      'Adicione a medida a um visual de Cartão para visualizar',
    ],
  },
  {
    id: 'custo-total',
    name: 'Custo Total',
    category: 'Financeiro',
    difficulty: 'Iniciante',
    description: 'Soma total de todos os custos.',
    dax: `Custo Total = SUM(Vendas[Custo])`,
    prerequisites: ['Tabela Vendas com coluna Custo numérica'],
    tags: ['custo', 'soma'],
    steps: [
      'Clique com botão direito na tabela Vendas',
      'Selecione "Nova Medida"',
      'Cole: Custo Total = SUM(Vendas[Custo])',
      'Pressione Enter',
    ],
  },
  {
    id: 'lucro-bruto',
    name: 'Lucro Bruto',
    category: 'Financeiro',
    difficulty: 'Iniciante',
    description: 'Diferença entre receita e custo total.',
    dax: `Lucro Bruto = [Receita Total] - [Custo Total]`,
    prerequisites: ['Medida Receita Total', 'Medida Custo Total'],
    tags: ['lucro', 'resultado'],
    steps: [
      'Certifique-se de ter as medidas Receita Total e Custo Total criadas',
      'Nova Medida na tabela Vendas',
      'Cole: Lucro Bruto = [Receita Total] - [Custo Total]',
      'Pressione Enter',
    ],
  },
  {
    id: 'margem-bruta',
    name: 'Margem Bruta %',
    category: 'Financeiro',
    difficulty: 'Iniciante',
    description: 'Percentual de lucro bruto em relação à receita.',
    dax: `Margem Bruta % = DIVIDE([Lucro Bruto], [Receita Total], 0)`,
    prerequisites: ['Medida Lucro Bruto', 'Medida Receita Total'],
    tags: ['margem', 'percentual', 'kpi'],
    steps: [
      'Certifique-se de ter Lucro Bruto e Receita Total criados',
      'Nova Medida',
      'Cole: Margem Bruta % = DIVIDE([Lucro Bruto], [Receita Total], 0)',
      'Pressione Enter',
      'Formate a medida como Porcentagem (% no painel de formatação)',
    ],
  },
  {
    id: 'crescimento-yoy',
    name: 'Crescimento Ano a Ano (YoY)',
    category: 'Financeiro',
    difficulty: 'Intermediário',
    description: 'Percentual de crescimento da receita em relação ao mesmo período do ano anterior.',
    dax: `Crescimento YoY% =
VAR ReceitaAtual = [Receita Total]
VAR ReceitaAnoAnterior = CALCULATE(
    [Receita Total],
    SAMEPERIODLASTYEAR(Calendario[Data])
)
RETURN
    DIVIDE(ReceitaAtual - ReceitaAnoAnterior, ReceitaAnoAnterior, BLANK())`,
    prerequisites: ['Medida Receita Total', 'Tabela Calendário marcada como tabela de datas', 'Relacionamento entre Vendas e Calendário'],
    tags: ['crescimento', 'yoy', 'time intelligence', 'comparação'],
    steps: [
      'Crie a tabela Calendário: Modelagem > Nova Tabela',
      'Use a fórmula: Calendario = CALENDAR(MIN(Vendas[Data]), MAX(Vendas[Data]))',
      'Marque como tabela de datas: Modelagem > Marcar como Tabela de Datas',
      'Crie relacionamento entre Vendas[Data] e Calendario[Data]',
      'Nova Medida e cole o código acima',
      'Pressione Enter',
      'Formate como Porcentagem',
    ],
  },
  {
    id: 'crescimento-mom',
    name: 'Crescimento Mês a Mês (MoM)',
    category: 'Financeiro',
    difficulty: 'Intermediário',
    description: 'Percentual de crescimento da receita em relação ao mês anterior.',
    dax: `Crescimento MoM% =
VAR ReceitaAtual = [Receita Total]
VAR ReceitaMesAnterior = CALCULATE(
    [Receita Total],
    PREVIOUSMONTH(Calendario[Data])
)
RETURN
    DIVIDE(ReceitaAtual - ReceitaMesAnterior, ReceitaMesAnterior, BLANK())`,
    prerequisites: ['Medida Receita Total', 'Tabela Calendário'],
    tags: ['crescimento', 'mom', 'mês a mês'],
    steps: [
      'Pré-requisito: Tabela Calendário configurada',
      'Nova Medida',
      'Cole o código acima',
      'Pressione Enter',
      'Formate como Porcentagem',
    ],
  },
  {
    id: 'receita-ytd',
    name: 'Receita YTD (Acumulado do Ano)',
    category: 'Financeiro',
    difficulty: 'Intermediário',
    description: 'Receita acumulada desde o início do ano até o período selecionado.',
    dax: `Receita YTD = TOTALYTD([Receita Total], Calendario[Data])`,
    prerequisites: ['Medida Receita Total', 'Tabela Calendário marcada'],
    tags: ['ytd', 'acumulado', 'time intelligence'],
    steps: [
      'Pré-requisito: Tabela Calendário marcada como tabela de datas',
      'Nova Medida',
      'Cole: Receita YTD = TOTALYTD([Receita Total], Calendario[Data])',
      'Pressione Enter',
      'Adicione em um gráfico de linhas com Data no eixo X',
    ],
  },
  {
    id: 'receita-mtd',
    name: 'Receita MTD (Acumulado do Mês)',
    category: 'Financeiro',
    difficulty: 'Intermediário',
    description: 'Receita acumulada desde o início do mês até o período selecionado.',
    dax: `Receita MTD = TOTALMTD([Receita Total], Calendario[Data])`,
    prerequisites: ['Medida Receita Total', 'Tabela Calendário marcada'],
    tags: ['mtd', 'acumulado', 'mês'],
    steps: [
      'Pré-requisito: Tabela Calendário marcada',
      'Nova Medida',
      'Cole: Receita MTD = TOTALMTD([Receita Total], Calendario[Data])',
      'Pressione Enter',
    ],
  },
  {
    id: 'receita-rolling-12m',
    name: 'Receita Rolling 12 Meses',
    category: 'Financeiro',
    difficulty: 'Avançado',
    description: 'Receita acumulada dos últimos 12 meses a partir da data selecionada.',
    dax: `Receita Rolling 12M =
CALCULATE(
    [Receita Total],
    DATESINPERIOD(
        Calendario[Data],
        LASTDATE(Calendario[Data]),
        -12,
        MONTH
    )
)`,
    prerequisites: ['Medida Receita Total', 'Tabela Calendário'],
    tags: ['rolling', '12 meses', 'janela móvel'],
    steps: [
      'Pré-requisito: Tabela Calendário marcada',
      'Nova Medida',
      'Cole o código acima',
      'Pressione Enter',
      'Use em gráfico de linhas para mostrar tendência sem sazonalidade',
    ],
  },

  // ===== VENDAS =====
  {
    id: 'total-pedidos',
    name: 'Total de Pedidos',
    category: 'Vendas',
    difficulty: 'Iniciante',
    description: 'Contagem total de pedidos realizados.',
    dax: `Total Pedidos = COUNTROWS(Pedidos)`,
    prerequisites: ['Tabela Pedidos'],
    tags: ['pedidos', 'contagem'],
    steps: [
      'Nova Medida na tabela Pedidos',
      'Cole: Total Pedidos = COUNTROWS(Pedidos)',
      'Pressione Enter',
      'Adicione a um visual de Cartão',
    ],
  },
  {
    id: 'ticket-medio',
    name: 'Ticket Médio',
    category: 'Vendas',
    difficulty: 'Iniciante',
    description: 'Valor médio por pedido ou transação.',
    dax: `Ticket Médio = DIVIDE([Receita Total], [Total Pedidos], 0)`,
    prerequisites: ['Medida Receita Total', 'Medida Total Pedidos'],
    tags: ['ticket', 'média', 'pedido'],
    steps: [
      'Certifique-se de ter Receita Total e Total Pedidos',
      'Nova Medida',
      'Cole: Ticket Médio = DIVIDE([Receita Total], [Total Pedidos], 0)',
      'Pressione Enter',
      'Formate com 2 casas decimais e símbolo de moeda',
    ],
  },
  {
    id: 'clientes-unicos',
    name: 'Clientes Únicos',
    category: 'Vendas',
    difficulty: 'Iniciante',
    description: 'Número de clientes distintos que realizaram compras.',
    dax: `Clientes Únicos = DISTINCTCOUNT(Vendas[ClienteID])`,
    prerequisites: ['Tabela Vendas com coluna ClienteID'],
    tags: ['clientes', 'únicos', 'distintos'],
    steps: [
      'Nova Medida na tabela Vendas',
      'Cole: Clientes Únicos = DISTINCTCOUNT(Vendas[ClienteID])',
      'Pressione Enter',
    ],
  },
  {
    id: 'unidades-vendidas',
    name: 'Unidades Vendidas',
    category: 'Vendas',
    difficulty: 'Iniciante',
    description: 'Total de unidades/quantidade vendidas.',
    dax: `Unidades Vendidas = SUM(Vendas[Quantidade])`,
    prerequisites: ['Tabela Vendas com coluna Quantidade'],
    tags: ['quantidade', 'unidades'],
    steps: [
      'Nova Medida',
      'Cole: Unidades Vendidas = SUM(Vendas[Quantidade])',
      'Pressione Enter',
    ],
  },
  {
    id: 'taxa-conversao',
    name: 'Taxa de Conversão',
    category: 'Vendas',
    difficulty: 'Intermediário',
    description: 'Percentual de oportunidades que se converteram em vendas.',
    dax: `Taxa de Conversão% =
DIVIDE(
    COUNTROWS(FILTER(Oportunidades, Oportunidades[Status] = "Ganho")),
    COUNTROWS(Oportunidades),
    0
)`,
    prerequisites: ['Tabela Oportunidades com coluna Status'],
    tags: ['conversão', 'funil', 'taxa'],
    steps: [
      'Nova Medida na tabela Oportunidades',
      'Cole o código acima',
      'Pressione Enter',
      'Formate como Porcentagem',
    ],
  },
  {
    id: 'ranking-produtos',
    name: 'Ranking de Produtos',
    category: 'Vendas',
    difficulty: 'Intermediário',
    description: 'Classifica produtos por receita total em ordem decrescente.',
    dax: `Rank Produto = RANKX(ALL(Produtos), [Receita Total], , DESC, Dense)`,
    prerequisites: ['Medida Receita Total', 'Tabela Produtos'],
    tags: ['ranking', 'top', 'classificação'],
    steps: [
      'Certifique-se de ter a medida Receita Total',
      'Nova Medida',
      'Cole: Rank Produto = RANKX(ALL(Produtos), [Receita Total], , DESC, Dense)',
      'Pressione Enter',
      'Use em uma tabela visual com a coluna Nome do Produto',
      'Filtre por Rank Produto <= 10 para ver o Top 10',
    ],
  },
  {
    id: 'share-receita',
    name: 'Share de Receita %',
    category: 'Vendas',
    difficulty: 'Intermediário',
    description: 'Percentual de participação de uma categoria/produto no total de receita.',
    dax: `Share Receita % =
DIVIDE(
    [Receita Total],
    CALCULATE([Receita Total], ALL(Produtos)),
    0
)`,
    prerequisites: ['Medida Receita Total', 'Tabela Produtos'],
    tags: ['share', 'participação', 'percentual'],
    steps: [
      'Nova Medida',
      'Cole o código acima',
      'Pressione Enter',
      'Formate como Porcentagem',
      'Use em uma matriz com Categoria ou Produto no eixo',
    ],
  },
  {
    id: 'receita-por-cliente',
    name: 'Receita por Cliente',
    category: 'Vendas',
    difficulty: 'Intermediário',
    description: 'Receita média gerada por cada cliente único.',
    dax: `Receita por Cliente = DIVIDE([Receita Total], [Clientes Únicos], 0)`,
    prerequisites: ['Medida Receita Total', 'Medida Clientes Únicos'],
    tags: ['ltv', 'cliente', 'média'],
    steps: [
      'Certifique-se de ter as medidas dependentes',
      'Nova Medida',
      'Cole: Receita por Cliente = DIVIDE([Receita Total], [Clientes Únicos], 0)',
      'Pressione Enter',
    ],
  },

  // ===== RH =====
  {
    id: 'headcount',
    name: 'Headcount Total',
    category: 'RH',
    difficulty: 'Iniciante',
    description: 'Número total de funcionários ativos.',
    dax: `Headcount = COUNTROWS(FILTER(Funcionarios, Funcionarios[Status] = "Ativo"))`,
    prerequisites: ['Tabela Funcionarios com coluna Status'],
    tags: ['headcount', 'funcionários', 'rh'],
    steps: [
      'Nova Medida na tabela Funcionarios',
      'Cole: Headcount = COUNTROWS(FILTER(Funcionarios, Funcionarios[Status] = "Ativo"))',
      'Pressione Enter',
    ],
  },
  {
    id: 'taxa-turnover',
    name: 'Taxa de Turnover',
    category: 'RH',
    difficulty: 'Intermediário',
    description: 'Percentual de rotatividade de funcionários no período.',
    dax: `Taxa Turnover% =
VAR Desligamentos = COUNTROWS(FILTER(Funcionarios, Funcionarios[Status] = "Desligado"))
VAR MediaHeadcount = DIVIDE([Headcount] + ([Headcount] + Desligamentos), 2)
RETURN
    DIVIDE(Desligamentos, MediaHeadcount, 0)`,
    prerequisites: ['Tabela Funcionarios com coluna Status (Ativo/Desligado)'],
    tags: ['turnover', 'rotatividade', 'rh'],
    steps: [
      'Certifique-se de ter a medida Headcount',
      'Nova Medida',
      'Cole o código acima',
      'Pressione Enter',
      'Formate como Porcentagem',
    ],
  },
  {
    id: 'absenteismo',
    name: 'Taxa de Absenteísmo',
    category: 'RH',
    difficulty: 'Intermediário',
    description: 'Percentual de horas de ausência em relação às horas esperadas.',
    dax: `Absenteísmo% =
DIVIDE(
    SUM(Ausencias[HorasAusencia]),
    SUM(Ausencias[HorasEsperadas]),
    0
)`,
    prerequisites: ['Tabela Ausencias com colunas HorasAusencia e HorasEsperadas'],
    tags: ['absenteísmo', 'ausência', 'rh'],
    steps: [
      'Nova Medida na tabela Ausencias',
      'Cole o código acima',
      'Pressione Enter',
      'Formate como Porcentagem',
    ],
  },
  {
    id: 'folha-total',
    name: 'Folha de Pagamento Total',
    category: 'RH',
    difficulty: 'Iniciante',
    description: 'Soma total da folha de pagamento no período.',
    dax: `Folha Total = SUM(Folha[Salario])`,
    prerequisites: ['Tabela Folha com coluna Salario'],
    tags: ['folha', 'salário', 'rh', 'custos'],
    steps: [
      'Nova Medida na tabela Folha',
      'Cole: Folha Total = SUM(Folha[Salario])',
      'Pressione Enter',
    ],
  },
  {
    id: 'salario-medio',
    name: 'Salário Médio',
    category: 'RH',
    difficulty: 'Iniciante',
    description: 'Média salarial dos funcionários.',
    dax: `Salário Médio = AVERAGE(Funcionarios[Salario])`,
    prerequisites: ['Tabela Funcionarios com coluna Salario'],
    tags: ['salário', 'média', 'rh'],
    steps: [
      'Nova Medida na tabela Funcionarios',
      'Cole: Salário Médio = AVERAGE(Funcionarios[Salario])',
      'Pressione Enter',
    ],
  },

  // ===== TIME INTELLIGENCE =====
  {
    id: 'receita-ano-anterior',
    name: 'Receita Ano Anterior (LY)',
    category: 'Inteligência de Tempo',
    difficulty: 'Intermediário',
    description: 'Receita do mesmo período do ano anterior.',
    dax: `Receita LY = CALCULATE([Receita Total], SAMEPERIODLASTYEAR(Calendario[Data]))`,
    prerequisites: ['Medida Receita Total', 'Tabela Calendário marcada'],
    tags: ['ly', 'ano anterior', 'time intelligence'],
    steps: [
      'Pré-requisito: Tabela Calendário marcada como tabela de datas',
      'Nova Medida',
      'Cole: Receita LY = CALCULATE([Receita Total], SAMEPERIODLASTYEAR(Calendario[Data]))',
      'Pressione Enter',
    ],
  },
  {
    id: 'receita-mes-anterior',
    name: 'Receita Mês Anterior (PM)',
    category: 'Inteligência de Tempo',
    difficulty: 'Intermediário',
    description: 'Receita do mês anterior completo.',
    dax: `Receita PM = CALCULATE([Receita Total], PREVIOUSMONTH(Calendario[Data]))`,
    prerequisites: ['Medida Receita Total', 'Tabela Calendário marcada'],
    tags: ['pm', 'mês anterior', 'time intelligence'],
    steps: [
      'Pré-requisito: Tabela Calendário marcada',
      'Nova Medida',
      'Cole: Receita PM = CALCULATE([Receita Total], PREVIOUSMONTH(Calendario[Data]))',
      'Pressione Enter',
    ],
  },
  {
    id: 'variacao-vs-ly',
    name: 'Variação vs. Ano Anterior',
    category: 'Inteligência de Tempo',
    difficulty: 'Intermediário',
    description: 'Diferença absoluta e percentual da receita em relação ao ano anterior.',
    dax: `Var vs LY = [Receita Total] - [Receita LY]

Var vs LY % = DIVIDE([Var vs LY], [Receita LY], BLANK())`,
    prerequisites: ['Medida Receita Total', 'Medida Receita LY'],
    tags: ['variação', 'ly', 'delta'],
    steps: [
      'Crie primeiro a medida Receita LY',
      'Nova Medida: Var vs LY = [Receita Total] - [Receita LY]',
      'Nova Medida: Var vs LY % = DIVIDE([Var vs LY], [Receita LY], BLANK())',
      'Formate Var vs LY % como Porcentagem',
      'Use ícones condicionais no visual para destacar positivo/negativo',
    ],
  },
  {
    id: 'media-movel-3m',
    name: 'Média Móvel 3 Meses',
    category: 'Inteligência de Tempo',
    difficulty: 'Avançado',
    description: 'Média da receita dos últimos 3 meses para suavizar sazonalidade.',
    dax: `Média Móvel 3M =
CALCULATE(
    [Receita Total],
    DATESINPERIOD(
        Calendario[Data],
        LASTDATE(Calendario[Data]),
        -3,
        MONTH
    )
) / 3`,
    prerequisites: ['Medida Receita Total', 'Tabela Calendário marcada'],
    tags: ['média móvel', 'tendência', 'suavização'],
    steps: [
      'Pré-requisito: Tabela Calendário marcada',
      'Nova Medida',
      'Cole o código acima',
      'Pressione Enter',
      'Use em gráfico de linhas junto com Receita Total para comparar',
    ],
  },

  // ===== OPERACIONAL =====
  {
    id: 'taxa-devolucao',
    name: 'Taxa de Devolução',
    category: 'Operacional',
    difficulty: 'Intermediário',
    description: 'Percentual de pedidos devolvidos em relação ao total.',
    dax: `Taxa Devolução% =
DIVIDE(
    COUNTROWS(FILTER(Pedidos, Pedidos[Status] = "Devolvido")),
    [Total Pedidos],
    0
)`,
    prerequisites: ['Tabela Pedidos com coluna Status', 'Medida Total Pedidos'],
    tags: ['devolução', 'retorno', 'qualidade'],
    steps: [
      'Nova Medida',
      'Cole o código acima',
      'Pressione Enter',
      'Formate como Porcentagem',
    ],
  },
  {
    id: 'nps-score',
    name: 'NPS Score',
    category: 'Operacional',
    difficulty: 'Avançado',
    description: 'Net Promoter Score calculado a partir de avaliações de 0 a 10.',
    dax: `NPS Score =
VAR TotalRespostas = COUNTROWS(NPS)
VAR Promotores = COUNTROWS(FILTER(NPS, NPS[Nota] >= 9))
VAR Detratores = COUNTROWS(FILTER(NPS, NPS[Nota] <= 6))
RETURN
    DIVIDE(Promotores - Detratores, TotalRespostas, 0) * 100`,
    prerequisites: ['Tabela NPS com coluna Nota (0-10)'],
    tags: ['nps', 'satisfação', 'promotores'],
    steps: [
      'Nova Medida na tabela NPS',
      'Cole o código acima',
      'Pressione Enter',
      'Adicione a um visual de Medidor com escala de -100 a 100',
    ],
  },
  {
    id: 'prazo-medio-entrega',
    name: 'Prazo Médio de Entrega (dias)',
    category: 'Operacional',
    difficulty: 'Intermediário',
    description: 'Número médio de dias entre o pedido e a entrega.',
    dax: `Prazo Médio Entrega =
AVERAGEX(
    Pedidos,
    DATEDIFF(Pedidos[DataPedido], Pedidos[DataEntrega], DAY)
)`,
    prerequisites: ['Tabela Pedidos com colunas DataPedido e DataEntrega'],
    tags: ['prazo', 'entrega', 'logística'],
    steps: [
      'Nova Medida na tabela Pedidos',
      'Cole o código acima',
      'Pressione Enter',
      'Use em um visual de Cartão para exibir o prazo médio',
    ],
  },
  {
    id: 'estoque-disponivel',
    name: 'Estoque Disponível',
    category: 'Operacional',
    difficulty: 'Iniciante',
    description: 'Quantidade disponível em estoque.',
    dax: `Estoque Disponível = SUM(Estoque[Quantidade])`,
    prerequisites: ['Tabela Estoque com coluna Quantidade'],
    tags: ['estoque', 'inventário'],
    steps: [
      'Nova Medida na tabela Estoque',
      'Cole: Estoque Disponível = SUM(Estoque[Quantidade])',
      'Pressione Enter',
    ],
  },

  // ===== MARKETING =====
  {
    id: 'cac',
    name: 'Custo de Aquisição de Cliente (CAC)',
    category: 'Marketing',
    difficulty: 'Intermediário',
    description: 'Custo médio para adquirir um novo cliente.',
    dax: `CAC =
DIVIDE(
    SUM(Marketing[CustoTotal]),
    [Novos Clientes],
    0
)`,
    prerequisites: ['Tabela Marketing com coluna CustoTotal', 'Medida Novos Clientes'],
    tags: ['cac', 'aquisição', 'marketing'],
    steps: [
      'Nova Medida',
      'Cole o código acima',
      'Pressione Enter',
      'Compare com o LTV para avaliar rentabilidade',
    ],
  },
  {
    id: 'roi-marketing',
    name: 'ROI de Marketing',
    category: 'Marketing',
    difficulty: 'Intermediário',
    description: 'Retorno sobre o investimento em marketing.',
    dax: `ROI Marketing% =
VAR Investimento = SUM(Marketing[CustoTotal])
VAR ReceitaGerada = [Receita Total]
RETURN
    DIVIDE(ReceitaGerada - Investimento, Investimento, 0)`,
    prerequisites: ['Tabela Marketing com CustoTotal', 'Medida Receita Total'],
    tags: ['roi', 'marketing', 'retorno'],
    steps: [
      'Nova Medida',
      'Cole o código acima',
      'Pressione Enter',
      'Formate como Porcentagem',
    ],
  },
  {
    id: 'taxa-retencao',
    name: 'Taxa de Retenção de Clientes',
    category: 'Marketing',
    difficulty: 'Avançado',
    description: 'Percentual de clientes que realizaram compras tanto no período anterior quanto no atual.',
    dax: `Taxa Retenção% =
VAR ClientesAtuais = VALUES(Vendas[ClienteID])
VAR ClientesPeriodoAnterior = CALCULATETABLE(
    VALUES(Vendas[ClienteID]),
    PREVIOUSMONTH(Calendario[Data])
)
VAR ClientesRetidos = INTERSECT(ClientesAtuais, ClientesPeriodoAnterior)
RETURN
    DIVIDE(COUNTROWS(ClientesRetidos), COUNTROWS(ClientesPeriodoAnterior), 0)`,
    prerequisites: ['Tabela Vendas com ClienteID', 'Tabela Calendário marcada'],
    tags: ['retenção', 'churn', 'fidelidade'],
    steps: [
      'Pré-requisito: Tabela Calendário marcada',
      'Nova Medida',
      'Cole o código acima',
      'Pressione Enter',
      'Formate como Porcentagem',
      'Use em análise temporal com Calendário no eixo X',
    ],
  },
];

export const measureCategories = [...new Set(measuresLibrary.map(m => m.category))];
export const measureDifficulties = ['Iniciante', 'Intermediário', 'Avançado'];

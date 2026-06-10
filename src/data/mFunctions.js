export const mFunctions = [
  // ===== TABLE =====
  {
    name: 'Table.SelectRows',
    category: 'Tabela',
    syntax: 'Table.SelectRows(table as table, condition as function) as table',
    description: 'Filtra as linhas de uma tabela com base em uma condição.',
    examples: [
      {
        code: 'Table.SelectRows(Source, each [Valor] > 1000)',
        desc: 'Mantém apenas linhas onde o Valor é maior que 1000.',
      },
      {
        code: 'Table.SelectRows(Source, each [Status] = "Ativo")',
        desc: 'Filtra linhas com Status igual a "Ativo".',
      },
    ],
    steps: [
      'Abra o Power Query Editor (Transformar Dados)',
      'Clique em "Editor Avançado"',
      'Adicione Table.SelectRows após a etapa anterior',
      'Use each [Coluna] = "valor" como condição',
      'Clique em "Concluído"',
    ],
  },
  {
    name: 'Table.SelectColumns',
    category: 'Tabela',
    syntax: 'Table.SelectColumns(table as table, columns as any) as table',
    description: 'Seleciona apenas as colunas especificadas de uma tabela.',
    examples: [
      {
        code: 'Table.SelectColumns(Source, {"Nome", "Valor", "Data"})',
        desc: 'Mantém apenas as colunas Nome, Valor e Data.',
      },
    ],
    steps: [
      'No Power Query, selecione as colunas desejadas segurando Ctrl',
      'Clique com botão direito > "Remover Outras Colunas"',
      'Ou use o Editor Avançado com Table.SelectColumns',
    ],
  },
  {
    name: 'Table.RemoveColumns',
    category: 'Tabela',
    syntax: 'Table.RemoveColumns(table as table, columns as any) as table',
    description: 'Remove colunas específicas de uma tabela.',
    examples: [
      {
        code: 'Table.RemoveColumns(Source, {"ColunaInutil", "OutraColuna"})',
        desc: 'Remove as colunas especificadas.',
      },
    ],
    steps: [
      'No Power Query, selecione as colunas a remover segurando Ctrl',
      'Clique com botão direito > "Remover Colunas"',
      'Ou use Table.RemoveColumns no Editor Avançado',
    ],
  },
  {
    name: 'Table.RenameColumns',
    category: 'Tabela',
    syntax: 'Table.RenameColumns(table as table, renames as list) as table',
    description: 'Renomeia colunas de uma tabela.',
    examples: [
      {
        code: 'Table.RenameColumns(Source, {{"OldName", "NewName"}, {"id", "ID"}})',
        desc: 'Renomeia OldName para NewName e id para ID.',
      },
    ],
    steps: [
      'No Power Query, dê duplo clique no cabeçalho da coluna',
      'Digite o novo nome e pressione Enter',
      'Ou use Table.RenameColumns no Editor Avançado',
    ],
  },
  {
    name: 'Table.AddColumn',
    category: 'Tabela',
    syntax: 'Table.AddColumn(table as table, newColumnName as text, columnGenerator as function) as table',
    description: 'Adiciona uma nova coluna calculada a uma tabela.',
    examples: [
      {
        code: 'Table.AddColumn(Source, "Receita", each [Quantidade] * [PrecoUnitario])',
        desc: 'Adiciona coluna Receita = Quantidade × Preço.',
      },
      {
        code: 'Table.AddColumn(Source, "Categoria", each if [Valor] > 1000 then "Premium" else "Standard")',
        desc: 'Categoriza linhas baseado no valor.',
      },
    ],
    steps: [
      'No Power Query, clique em "Adicionar Coluna" no menu',
      'Escolha "Coluna Personalizada"',
      'Digite o nome e a fórmula da coluna',
      'Clique em OK',
    ],
  },
  {
    name: 'Table.TransformColumnTypes',
    category: 'Tabela',
    syntax: 'Table.TransformColumnTypes(table as table, typeTransformations as list) as table',
    description: 'Altera os tipos de dados das colunas especificadas.',
    examples: [
      {
        code: 'Table.TransformColumnTypes(Source, {{"Data", type date}, {"Valor", type number}, {"Nome", type text}})',
        desc: 'Define tipos para Data, Valor e Nome.',
      },
    ],
    steps: [
      'Selecione a coluna no Power Query',
      'Clique no ícone de tipo no cabeçalho da coluna',
      'Escolha o tipo desejado',
      'Ou use Table.TransformColumnTypes no Editor Avançado',
    ],
  },
  {
    name: 'Table.TransformColumns',
    category: 'Tabela',
    syntax: 'Table.TransformColumns(table as table, transformOperations as list) as table',
    description: 'Aplica transformações às colunas especificadas.',
    examples: [
      {
        code: 'Table.TransformColumns(Source, {{"Nome", Text.Upper}, {"Valor", each _ * 1.1}})',
        desc: 'Converte Nome para maiúsculas e aumenta Valor em 10%.',
      },
    ],
    steps: [
      'No Power Query, selecione a coluna',
      'Use "Transformar" no menu para aplicar transformações comuns',
      'Ou use Table.TransformColumns no Editor Avançado',
    ],
  },
  {
    name: 'Table.Sort',
    category: 'Tabela',
    syntax: 'Table.Sort(table as table, comparisonCriteria as any) as table',
    description: 'Ordena uma tabela por uma ou mais colunas.',
    examples: [
      {
        code: 'Table.Sort(Source, {{"Data", Order.Descending}, {"Valor", Order.Ascending}})',
        desc: 'Ordena por Data decrescente e Valor crescente.',
      },
    ],
    steps: [
      'No Power Query, clique na seta ao lado do cabeçalho da coluna',
      'Escolha "Classificar em Ordem Crescente" ou "Decrescente"',
    ],
  },
  {
    name: 'Table.Distinct',
    category: 'Tabela',
    syntax: 'Table.Distinct(table as table) as table',
    description: 'Remove linhas duplicadas de uma tabela.',
    examples: [
      {
        code: 'Table.Distinct(Source)',
        desc: 'Remove todas as linhas duplicadas.',
      },
      {
        code: 'Table.Distinct(Table.SelectColumns(Source, {"ClienteID"}))',
        desc: 'Lista de IDs de clientes únicos.',
      },
    ],
    steps: [
      'No Power Query, clique em "Remover Linhas" no menu Início',
      'Escolha "Remover Duplicatas"',
    ],
  },
  {
    name: 'Table.Group',
    category: 'Tabela',
    syntax: 'Table.Group(table, key, aggregatedColumns) as table',
    description: 'Agrupa uma tabela por uma ou mais colunas e aplica agregações.',
    examples: [
      {
        code: `Table.Group(Source, {"Produto"}, {
    {"TotalVendas", each List.Sum([Valor]), type number},
    {"QtdPedidos", each Table.RowCount(_), type number}
})`,
        desc: 'Agrupa por Produto, somando valores e contando pedidos.',
      },
    ],
    steps: [
      'No Power Query, clique em "Transformar" > "Agrupar Por"',
      'Selecione as colunas de agrupamento',
      'Defina as agregações desejadas',
      'Clique em OK',
    ],
  },
  {
    name: 'Table.NestedJoin',
    category: 'Tabela',
    syntax: 'Table.NestedJoin(table1, key1, table2, key2, newColumnName, joinKind)',
    description: 'Combina duas tabelas usando uma coluna chave.',
    examples: [
      {
        code: 'Table.NestedJoin(Vendas, "ProdutoID", Produtos, "ID", "ProdutoDetalhe", JoinKind.LeftOuter)',
        desc: 'Une Vendas com Produtos pelo ID.',
      },
    ],
    steps: [
      'No Power Query, clique em "Combinar" > "Mesclar Consultas"',
      'Selecione as colunas chave de cada tabela',
      'Escolha o tipo de junção (Inner, Left Outer, etc.)',
      'Clique em OK e expanda a coluna aninhada',
    ],
  },
  {
    name: 'Table.Join',
    category: 'Tabela',
    syntax: 'Table.Join(table1, key1, table2, key2, joinKind) as table',
    description: 'Une duas tabelas sem criar colunas aninhadas.',
    examples: [
      {
        code: 'Table.Join(Vendas, "ProdutoID", Produtos, "ID", JoinKind.Inner)',
        desc: 'Junção interna de Vendas e Produtos.',
      },
    ],
    steps: [
      'Use Table.NestedJoin no Power Query UI',
      'Ou use Table.Join no Editor Avançado para junções diretas',
    ],
  },
  {
    name: 'Table.Combine',
    category: 'Tabela',
    syntax: 'Table.Combine(tables as list) as table',
    description: 'Combina (append) uma lista de tabelas em uma única tabela.',
    examples: [
      {
        code: 'Table.Combine({Vendas2022, Vendas2023, Vendas2024})',
        desc: 'Empilha as três tabelas de vendas.',
      },
    ],
    steps: [
      'No Power Query, clique em "Combinar" > "Acrescentar Consultas"',
      'Selecione as tabelas a combinar',
      'Clique em OK',
    ],
  },
  {
    name: 'Table.Pivot',
    category: 'Tabela',
    syntax: 'Table.Pivot(table, pivotValues, attributeColumn, valueColumn) as table',
    description: 'Transforma valores únicos de uma coluna em colunas separadas (Pivotar).',
    examples: [
      {
        code: 'Table.Pivot(Source, List.Distinct(Source[Mês]), "Mês", "Valor")',
        desc: 'Cria uma coluna para cada mês com os respectivos valores.',
      },
    ],
    steps: [
      'No Power Query, selecione a coluna de valores a pivotar',
      'Clique em "Transformar" > "Coluna Dinâmica"',
      'Selecione a coluna de valores',
      'Clique em OK',
    ],
  },
  {
    name: 'Table.Unpivot',
    category: 'Tabela',
    syntax: 'Table.Unpivot(table, pivotColumns, attributeColumn, valueColumn) as table',
    description: 'Transforma colunas em linhas (Despivotar).',
    examples: [
      {
        code: 'Table.Unpivot(Source, {"Jan", "Fev", "Mar"}, "Mês", "Valor")',
        desc: 'Transforma colunas de meses em linhas.',
      },
    ],
    steps: [
      'No Power Query, selecione as colunas a despivotar (Ctrl+clique)',
      'Clique com botão direito > "Transformar em Linhas" (Unpivot)',
      'Ou use "Transformar" > "Transformar Outras Colunas em Linhas"',
    ],
  },
  {
    name: 'Table.FillDown',
    category: 'Tabela',
    syntax: 'Table.FillDown(table as table, columns as list) as table',
    description: 'Preenche valores nulos nas colunas especificadas com o último valor não nulo acima.',
    examples: [
      {
        code: 'Table.FillDown(Source, {"Categoria", "Departamento"})',
        desc: 'Preenche células vazias com o valor da linha anterior.',
      },
    ],
    steps: [
      'Selecione a coluna com valores nulos no Power Query',
      'Clique em "Transformar" > "Preencher" > "Para Baixo"',
    ],
  },
  {
    name: 'Table.FillUp',
    category: 'Tabela',
    syntax: 'Table.FillUp(table as table, columns as list) as table',
    description: 'Preenche valores nulos para cima.',
    examples: [
      {
        code: 'Table.FillUp(Source, {"Total"})',
        desc: 'Preenche valores nulos com o próximo valor válido abaixo.',
      },
    ],
    steps: [
      'Selecione a coluna no Power Query',
      'Clique em "Transformar" > "Preencher" > "Para Cima"',
    ],
  },
  {
    name: 'Table.Skip',
    category: 'Tabela',
    syntax: 'Table.Skip(table as table, countOrCondition as any) as table',
    description: 'Remove as primeiras N linhas de uma tabela.',
    examples: [
      {
        code: 'Table.Skip(Source, 3)',
        desc: 'Remove as 3 primeiras linhas (ex: cabeçalhos extras).',
      },
    ],
    steps: [
      'No Power Query, clique em "Remover Linhas" > "Remover Primeiras Linhas"',
      'Digite o número de linhas a remover',
    ],
  },
  {
    name: 'Table.FirstN',
    category: 'Tabela',
    syntax: 'Table.FirstN(table as table, countOrCondition as any) as table',
    description: 'Retorna as primeiras N linhas de uma tabela.',
    examples: [
      {
        code: 'Table.FirstN(Source, 100)',
        desc: 'Retorna as primeiras 100 linhas para amostragem.',
      },
    ],
    steps: [
      'Use no Editor Avançado para limitar linhas durante o desenvolvimento',
    ],
  },
  {
    name: 'Table.RowCount',
    category: 'Tabela',
    syntax: 'Table.RowCount(table as table) as number',
    description: 'Retorna o número de linhas em uma tabela.',
    examples: [
      {
        code: 'TotalLinhas = Table.RowCount(Source)',
        desc: 'Conta o total de linhas na fonte.',
      },
    ],
    steps: [
      'Use no Editor Avançado para contar linhas',
      'Útil em condições e validações',
    ],
  },

  // ===== TEXT =====
  {
    name: 'Text.Upper',
    category: 'Texto',
    syntax: 'Text.Upper(text as nullable text) as nullable text',
    description: 'Converte texto para maiúsculas.',
    examples: [{ code: 'Text.Upper([Nome])', desc: 'Converte o campo Nome para maiúsculas.' }],
    steps: [
      'Selecione a coluna no Power Query',
      'Clique em "Transformar" > "Formato" > "MAIÚSCULAS"',
    ],
  },
  {
    name: 'Text.Lower',
    category: 'Texto',
    syntax: 'Text.Lower(text as nullable text) as nullable text',
    description: 'Converte texto para minúsculas.',
    examples: [{ code: 'Text.Lower([Email])', desc: 'Padroniza emails em minúsculas.' }],
    steps: ['Selecione a coluna', 'Clique em "Transformar" > "Formato" > "minúsculas"'],
  },
  {
    name: 'Text.Trim',
    category: 'Texto',
    syntax: 'Text.Trim(text as nullable text) as nullable text',
    description: 'Remove espaços do início e do fim do texto.',
    examples: [{ code: 'Text.Trim([Nome])', desc: 'Remove espaços extras em nomes.' }],
    steps: ['Selecione a coluna', 'Clique em "Transformar" > "Formato" > "Cortar"'],
  },
  {
    name: 'Text.Clean',
    category: 'Texto',
    syntax: 'Text.Clean(text as nullable text) as nullable text',
    description: 'Remove caracteres não imprimíveis do texto.',
    examples: [{ code: 'Text.Clean([Descricao])', desc: 'Limpa caracteres especiais da descrição.' }],
    steps: ['Selecione a coluna', 'Clique em "Transformar" > "Formato" > "Limpar"'],
  },
  {
    name: 'Text.Replace',
    category: 'Texto',
    syntax: 'Text.Replace(text as nullable text, old as text, new as text) as nullable text',
    description: 'Substitui todas as ocorrências de um texto por outro.',
    examples: [
      { code: 'Text.Replace([Telefone], "-", "")', desc: 'Remove todos os hífens do telefone.' },
      { code: 'Text.Replace([Valor], ",", ".")', desc: 'Substitui vírgula por ponto decimal.' },
    ],
    steps: [
      'No Power Query, selecione a coluna',
      'Clique em "Transformar" > "Substituir Valores"',
      'Digite o valor a encontrar e o de substituição',
    ],
  },
  {
    name: 'Text.Split',
    category: 'Texto',
    syntax: 'Text.Split(text as text, separator as text) as list',
    description: 'Divide um texto em uma lista usando o separador especificado.',
    examples: [
      { code: 'Text.Split([NomeCompleto], " ")', desc: 'Separa o nome completo em partes.' },
      { code: 'Text.Split([Tags], ",")', desc: 'Separa tags separadas por vírgula.' },
    ],
    steps: [
      'No Power Query, selecione a coluna',
      'Clique em "Transformar" > "Dividir Coluna" > "Por Delimitador"',
    ],
  },
  {
    name: 'Text.StartsWith',
    category: 'Texto',
    syntax: 'Text.StartsWith(text as nullable text, substring as text) as logical',
    description: 'Retorna true se o texto começa com a substring especificada.',
    examples: [
      { code: 'Text.StartsWith([Email], "admin")', desc: 'Verifica se o email começa com "admin".' },
    ],
    steps: ['Use em Table.SelectRows para filtrar por prefixo', 'Ou em Table.AddColumn para criar colunas booleanas'],
  },
  {
    name: 'Text.EndsWith',
    category: 'Texto',
    syntax: 'Text.EndsWith(text as nullable text, substring as text) as logical',
    description: 'Retorna true se o texto termina com a substring especificada.',
    examples: [
      { code: 'Text.EndsWith([Email], "@gmail.com")', desc: 'Verifica se é email Gmail.' },
    ],
    steps: ['Use em Table.SelectRows para filtrar por sufixo'],
  },
  {
    name: 'Text.Contains',
    category: 'Texto',
    syntax: 'Text.Contains(text as nullable text, substring as text) as logical',
    description: 'Retorna true se o texto contém a substring especificada.',
    examples: [
      { code: 'Text.Contains([Descricao], "urgente")', desc: 'Verifica se a descrição contém "urgente".' },
    ],
    steps: ['Use em Table.SelectRows para filtros de texto parcial'],
  },
  {
    name: 'Text.Length',
    category: 'Texto',
    syntax: 'Text.Length(text as nullable text) as nullable number',
    description: 'Retorna o número de caracteres em uma string.',
    examples: [
      { code: 'Text.Length([CPF])', desc: 'Conta os caracteres do CPF para validação.' },
    ],
    steps: ['Use em Table.AddColumn para criar coluna de comprimento', 'Ou em filtros para validar tamanho de campos'],
  },
  {
    name: 'Text.PadStart',
    category: 'Texto',
    syntax: 'Text.PadStart(text as nullable text, count as number, character as char) as nullable text',
    description: 'Preenche o texto com caracteres no início até atingir o comprimento especificado.',
    examples: [
      { code: 'Text.PadStart(Text.From([Codigo]), 6, "0")', desc: 'Preenche código com zeros à esquerda: "42" → "000042".' },
    ],
    steps: ['Use em Table.AddColumn para padronizar formatos de código'],
  },

  // ===== NUMBER =====
  {
    name: 'Number.Round',
    category: 'Número',
    syntax: 'Number.Round(number as nullable number, digits as nullable number) as nullable number',
    description: 'Arredonda um número para o número especificado de casas decimais.',
    examples: [
      { code: 'Number.Round([Valor], 2)', desc: 'Arredonda o valor para 2 casas decimais.' },
    ],
    steps: ['Use em Table.TransformColumns ou Table.AddColumn'],
  },
  {
    name: 'Number.Abs',
    category: 'Número',
    syntax: 'Number.Abs(number as nullable number) as nullable number',
    description: 'Retorna o valor absoluto de um número.',
    examples: [
      { code: 'Number.Abs([Variacao])', desc: 'Converte variação negativa para positiva.' },
    ],
    steps: ['Use em colunas calculadas para valores absolutos'],
  },
  {
    name: 'Number.From',
    category: 'Número',
    syntax: 'Number.From(value as any) as nullable number',
    description: 'Converte um valor para número.',
    examples: [
      { code: 'Number.From([ValorTexto])', desc: 'Converte texto "1234.56" para número.' },
    ],
    steps: ['Use para converter colunas de texto que contêm números'],
  },
  {
    name: 'Number.ToText',
    category: 'Número',
    syntax: 'Number.ToText(number as nullable number) as nullable text',
    description: 'Converte um número para texto.',
    examples: [
      { code: 'Number.ToText([Codigo])', desc: 'Converte código numérico para texto.' },
    ],
    steps: ['Use para concatenar números com texto em colunas calculadas'],
  },

  // ===== DATE =====
  {
    name: 'Date.From',
    category: 'Data',
    syntax: 'Date.From(value as any) as nullable date',
    description: 'Converte um valor para tipo data.',
    examples: [
      { code: 'Date.From([DataTexto])', desc: 'Converte texto de data para tipo date.' },
    ],
    steps: ['Use em Table.TransformColumnTypes ou Table.AddColumn para converter tipos de data'],
  },
  {
    name: 'Date.Year',
    category: 'Data',
    syntax: 'Date.Year(dateTime as any) as nullable number',
    description: 'Retorna o ano de uma data.',
    examples: [
      { code: 'Date.Year([Data])', desc: 'Extrai o ano da data.' },
    ],
    steps: ['Use em Table.AddColumn para criar coluna de ano para hierarquia de data'],
  },
  {
    name: 'Date.Month',
    category: 'Data',
    syntax: 'Date.Month(dateTime as any) as nullable number',
    description: 'Retorna o mês de uma data (1-12).',
    examples: [
      { code: 'Date.Month([Data])', desc: 'Extrai o número do mês.' },
    ],
    steps: ['Use em Table.AddColumn para criar coluna de mês'],
  },
  {
    name: 'Date.Day',
    category: 'Data',
    syntax: 'Date.Day(dateTime as any) as nullable number',
    description: 'Retorna o dia de uma data.',
    examples: [
      { code: 'Date.Day([Data])', desc: 'Extrai o dia do mês.' },
    ],
    steps: ['Use em Table.AddColumn para criar coluna de dia'],
  },
  {
    name: 'Date.AddDays',
    category: 'Data',
    syntax: 'Date.AddDays(dateTime as any, numberOfDays as number) as any',
    description: 'Adiciona um número de dias a uma data.',
    examples: [
      { code: 'Date.AddDays([DataPedido], 30)', desc: 'Data esperada de entrega 30 dias após o pedido.' },
    ],
    steps: ['Use em Table.AddColumn para calcular datas futuras ou passadas'],
  },
  {
    name: 'Date.AddMonths',
    category: 'Data',
    syntax: 'Date.AddMonths(dateTime as any, numberOfMonths as number) as any',
    description: 'Adiciona um número de meses a uma data.',
    examples: [
      { code: 'Date.AddMonths([DataInicio], 12)', desc: 'Data de vencimento um ano após o início.' },
    ],
    steps: ['Use em Table.AddColumn para calcular vencimentos e prazos'],
  },
  {
    name: 'Date.DayOfWeek',
    category: 'Data',
    syntax: 'Date.DayOfWeek(dateTime as any) as nullable number',
    description: 'Retorna o dia da semana como número (0=Segunda, 6=Domingo por padrão).',
    examples: [
      { code: 'Date.DayOfWeek([Data])', desc: 'Extrai o dia da semana para análise.' },
    ],
    steps: ['Use em Table.AddColumn para criar coluna de dia da semana'],
  },
  {
    name: 'Date.DayOfYear',
    category: 'Data',
    syntax: 'Date.DayOfYear(dateTime as any) as nullable number',
    description: 'Retorna o dia do ano (1-365/366).',
    examples: [
      { code: 'Date.DayOfYear([Data])', desc: 'Útil para cálculos de progresso no ano.' },
    ],
    steps: ['Use em Table.AddColumn para criar coluna de dia do ano'],
  },
  {
    name: 'Date.EndOfMonth',
    category: 'Data',
    syntax: 'Date.EndOfMonth(dateTime as any) as any',
    description: 'Retorna o último dia do mês para a data fornecida.',
    examples: [
      { code: 'Date.EndOfMonth([Data])', desc: 'Último dia do mês da data.' },
    ],
    steps: ['Use para calcular datas de vencimento de final de mês'],
  },

  // ===== LIST =====
  {
    name: 'List.Sum',
    category: 'Lista',
    syntax: 'List.Sum(list as list) as any',
    description: 'Retorna a soma de uma lista de números.',
    examples: [
      { code: 'List.Sum([Valores])', desc: 'Soma uma coluna de lista aninhada.' },
    ],
    steps: ['Use dentro de Table.Group para criar agregações personalizadas'],
  },
  {
    name: 'List.Average',
    category: 'Lista',
    syntax: 'List.Average(list as list) as any',
    description: 'Retorna a média de uma lista de números.',
    examples: [
      { code: 'List.Average([Notas])', desc: 'Média das notas em uma lista.' },
    ],
    steps: ['Use em Table.Group com {"Média", each List.Average([Notas])}'],
  },
  {
    name: 'List.Count',
    category: 'Lista',
    syntax: 'List.Count(list as list) as number',
    description: 'Retorna o número de itens em uma lista.',
    examples: [
      { code: 'List.Count([Itens])', desc: 'Conta itens em uma coluna de lista.' },
    ],
    steps: ['Use em Table.Group para contar itens por grupo'],
  },
  {
    name: 'List.Max',
    category: 'Lista',
    syntax: 'List.Max(list as list) as any',
    description: 'Retorna o maior valor de uma lista.',
    examples: [
      { code: 'List.Max([Valores])', desc: 'Maior valor em uma lista.' },
    ],
    steps: ['Use em Table.Group para máximo por grupo'],
  },
  {
    name: 'List.Min',
    category: 'Lista',
    syntax: 'List.Min(list as list) as any',
    description: 'Retorna o menor valor de uma lista.',
    examples: [
      { code: 'List.Min([Valores])', desc: 'Menor valor em uma lista.' },
    ],
    steps: ['Use em Table.Group para mínimo por grupo'],
  },
  {
    name: 'List.Distinct',
    category: 'Lista',
    syntax: 'List.Distinct(list as list) as list',
    description: 'Remove duplicatas de uma lista.',
    examples: [
      { code: 'List.Distinct([Categorias])', desc: 'Lista de categorias únicas.' },
    ],
    steps: ['Use com Table.Pivot para obter valores únicos para pivotamento'],
  },
  {
    name: 'List.Contains',
    category: 'Lista',
    syntax: 'List.Contains(list as list, value as any) as logical',
    description: 'Retorna true se a lista contém o valor especificado.',
    examples: [
      { code: 'List.Contains({"SP", "RJ", "MG"}, [Estado])', desc: 'Verifica se o estado é do sudeste.' },
    ],
    steps: ['Use em Table.SelectRows para filtros baseados em lista de valores'],
  },

  // ===== RECORD =====
  {
    name: 'Record.Field',
    category: 'Registro',
    syntax: 'Record.Field(record as record, field as text) as any',
    description: 'Retorna o valor de um campo específico de um registro.',
    examples: [
      { code: 'Record.Field([RegistroAninhado], "Nome")', desc: 'Extrai o campo Nome de um registro aninhado.' },
    ],
    steps: ['Use para expandir colunas de tipo Record no Power Query'],
  },
  {
    name: 'Record.ToTable',
    category: 'Registro',
    syntax: 'Record.ToTable(record as record) as table',
    description: 'Converte um registro em uma tabela com colunas Name e Value.',
    examples: [
      { code: 'Record.ToTable([PropriedadesJSON])', desc: 'Converte propriedades JSON em tabela.' },
    ],
    steps: ['Útil para trabalhar com dados JSON semi-estruturados'],
  },

  // ===== WEB/CONNECTORS =====
  {
    name: 'Web.Contents',
    category: 'Web / Conectores',
    syntax: 'Web.Contents(url as text, options as record) as binary',
    description: 'Baixa conteúdo de uma URL.',
    examples: [
      { code: 'Web.Contents("https://api.exemplo.com/dados")', desc: 'Acessa uma API REST.' },
    ],
    steps: [
      'No Power Query, clique em "Obter Dados" > "Web"',
      'Digite a URL da API',
      'Configure autenticação se necessário',
      'Expanda o JSON/XML retornado',
    ],
  },
  {
    name: 'Json.Document',
    category: 'Web / Conectores',
    syntax: 'Json.Document(jsonText as any) as any',
    description: 'Analisa texto JSON e retorna um valor M correspondente.',
    examples: [
      { code: 'Json.Document(Web.Contents("https://api.com/data"))', desc: 'Converte resposta de API JSON em dado M.' },
    ],
    steps: [
      'Após conectar à API com Web.Contents',
      'Aplique Json.Document para analisar o JSON',
      'Expanda as propriedades conforme necessário',
    ],
  },
  {
    name: 'Xml.Document',
    category: 'Web / Conectores',
    syntax: 'Xml.Document(xmlText as any) as any',
    description: 'Analisa texto XML e retorna uma tabela representando o documento.',
    examples: [
      { code: 'Xml.Document(Web.Contents("https://api.com/feed.xml"))', desc: 'Analisa um feed XML.' },
    ],
    steps: [
      'Conecte-se ao endpoint XML',
      'Use Xml.Document para analisar',
      'Expanda as colunas aninhadas',
    ],
  },

  // ===== FUNCTION =====
  {
    name: 'Function.Invoke',
    category: 'Função',
    syntax: 'Function.Invoke(function as function, args as list) as any',
    description: 'Invoca uma função com uma lista de argumentos.',
    examples: [
      { code: 'Function.Invoke(Text.Upper, {"hello"})', desc: 'Invoca Text.Upper com "hello".' },
    ],
    steps: ['Útil para chamadas de função dinâmicas no Power Query'],
  },
  {
    name: 'Value.ReplaceType',
    category: 'Tipo',
    syntax: 'Value.ReplaceType(value as any, newType as type) as any',
    description: 'Substitui o tipo de um valor sem conversão.',
    examples: [
      { code: 'Value.ReplaceType(Source, type table [ID = number, Nome = text])', desc: 'Define tipos das colunas explicitamente.' },
    ],
    steps: ['Use para definir tipos em consultas de desempenho crítico'],
  },
];

export const mCategories = [...new Set(mFunctions.map(f => f.category))];

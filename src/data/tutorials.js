export const tutorials = [
  // ===== INICIANTE =====
  {
    id: 'primeiro-relatorio',
    title: 'Seu Primeiro Relatório no Power BI',
    category: 'Iniciante',
    duration: '30 min',
    description: 'Aprenda a criar seu primeiro relatório do zero, conectando dados e criando visuais básicos.',
    tags: ['iniciante', 'básico', 'relatório', 'visuais'],
    steps: [
      {
        title: 'Baixar e Instalar o Power BI Desktop',
        content: 'Acesse powerbi.microsoft.com e baixe gratuitamente o Power BI Desktop para Windows. Execute o instalador e siga as instruções.',
        tip: 'O Power BI Desktop é gratuito! A assinatura paga (Power BI Pro/Premium) é necessária apenas para publicar e compartilhar relatórios.',
      },
      {
        title: 'Abrir o Power BI Desktop',
        content: 'Após a instalação, abra o Power BI Desktop. Você verá a tela de boas-vindas com opções para criar um novo relatório ou abrir um existente.',
      },
      {
        title: 'Conectar a uma Fonte de Dados',
        content: 'Clique em "Obter dados" na faixa de opções (ou na tela inicial). Escolha o tipo de arquivo:\n• Excel: clique em "Excel Pasta de Trabalho"\n• CSV: clique em "Texto/CSV"\n• SQL: clique em "SQL Server"\nNavegue até seu arquivo e clique em "Abrir".',
      },
      {
        title: 'Selecionar Tabelas/Planilhas',
        content: 'No Navegador, selecione as tabelas ou planilhas que deseja importar. Você pode visualizar os dados antes de carregar. Clique em "Carregar" para importar diretamente ou "Transformar Dados" para limpar primeiro.',
        tip: 'Sempre use "Transformar Dados" (Power Query) para verificar e limpar os dados antes de carregar.',
      },
      {
        title: 'Conhecer a Interface',
        content: 'O Power BI tem 3 visões:\n• Relatório: onde você cria visuais\n• Dados: visualiza os dados importados\n• Modelo: gerencia relacionamentos entre tabelas\n\nOs painéis laterais mostram Filtros, Visualizações e Campos.',
      },
      {
        title: 'Criar seu Primeiro Visual',
        content: 'Na visão Relatório, clique no ícone de Gráfico de Barras no painel Visualizações. Arraste a coluna de categoria para "Eixo" e a coluna de valor para "Valores". Um gráfico de barras será criado automaticamente!',
      },
      {
        title: 'Adicionar um Cartão KPI',
        content: 'Clique em um espaço vazio da tela. No painel Visualizações, clique no ícone de Cartão. Arraste uma medida de valor (ex: Total de Vendas) para "Campos". O cartão mostrará o valor total.',
      },
      {
        title: 'Adicionar uma Segmentação (Slicer)',
        content: 'Clique em um espaço vazio. Selecione o visual de Segmentação de Dados (slicer). Arraste uma coluna de categoria (ex: Ano, Região) para os Campos. Agora você pode filtrar todos os visuais clicando na segmentação.',
      },
      {
        title: 'Formatar os Visuais',
        content: 'Selecione um visual e clique no ícone de pincel no painel Visualizações para acessar opções de formatação:\n• Título: altere texto e cor\n• Cores de dados: personalize as cores\n• Rótulos de dados: ative para mostrar valores\n• Plano de fundo: ajuste a cor de fundo',
      },
      {
        title: 'Salvar o Relatório',
        content: 'Clique em Arquivo > Salvar (Ctrl+S). Escolha um nome e local para salvar o arquivo .pbix. Parabéns, você criou seu primeiro relatório!',
        tip: 'O arquivo .pbix contém seus dados, transformações, modelo e visuais. É o arquivo principal do Power BI Desktop.',
      },
    ],
  },
  {
    id: 'medidas-basicas',
    title: 'Criando Medidas Básicas com DAX',
    category: 'Iniciante',
    duration: '20 min',
    description: 'Aprenda a criar medidas DAX simples como totais, médias e contagens.',
    tags: ['dax', 'medidas', 'sum', 'average', 'count'],
    steps: [
      {
        title: 'O que são Medidas?',
        content: 'Medidas são cálculos DAX que são avaliados dinamicamente conforme os filtros mudam no relatório. Diferente de colunas calculadas (calculadas linha por linha), medidas são calculadas no momento da consulta, considerando o contexto atual.',
        tip: 'Use medidas para KPIs e agregações. Use colunas calculadas para atributos de dados.',
      },
      {
        title: 'Criar uma Medida de Soma',
        content: '1. Na faixa "Modelagem", clique em "Nova Medida"\n2. No editor de fórmulas, digite:\n   Total Vendas = SUM(Vendas[Valor])\n3. Pressione Enter\n4. A medida aparece no painel Campos com um ícone de calculadora',
      },
      {
        title: 'Criar uma Medida de Média',
        content: 'Nova Medida > Digite:\n   Ticket Médio = AVERAGE(Vendas[Valor])\n\nOu para divisão segura:\n   Ticket Médio = DIVIDE(SUM(Vendas[Valor]), COUNTROWS(Vendas), 0)',
      },
      {
        title: 'Criar uma Contagem',
        content: 'Nova Medida > Digite:\n   Total Clientes = DISTINCTCOUNT(Vendas[ClienteID])\n\nIsso conta quantos clientes únicos aparecem na tabela de vendas.',
      },
      {
        title: 'Usar Medidas em Visuais',
        content: 'Arraste as medidas criadas para os campos dos visuais:\n• Cartão: arraste uma medida para "Campos"\n• Gráfico de Barras: arraste para "Valores"\n• Tabela: arraste para "Valores"\n\nAs medidas respondem automaticamente aos filtros e segmentações.',
      },
      {
        title: 'Formatar Medidas',
        content: 'Selecione a medida no painel Campos. Na faixa "Ferramentas de Medida":\n• Formato: escolha Moeda, Número, Porcentagem, etc.\n• Casas decimais: defina a precisão\n• Separador de milhar: ative para facilitar leitura',
      },
    ],
  },
  {
    id: 'tabela-calendario',
    title: 'Criando uma Tabela Calendário',
    category: 'Iniciante',
    duration: '15 min',
    description: 'Aprenda a criar e configurar uma tabela de datas para usar funções de Time Intelligence.',
    tags: ['calendário', 'datas', 'time intelligence', 'tabela calculada'],
    steps: [
      {
        title: 'Por que preciso de uma Tabela Calendário?',
        content: 'As funções de Time Intelligence do DAX (TOTALYTD, SAMEPERIODLASTYEAR, etc.) requerem uma tabela de datas especial, marcada como "Tabela de Datas". Esta tabela deve ter uma linha para cada dia do período de análise.',
        tip: 'A tabela Calendário é fundamental. Crie ela antes de começar qualquer análise temporal.',
      },
      {
        title: 'Criar a Tabela Calendário com DAX',
        content: 'Clique em "Modelagem" > "Nova Tabela" e cole:\n\nCalendario = \nCALENDAR(\n    MIN(Vendas[Data]),\n    MAX(Vendas[Data])\n)\n\nIsto cria uma tabela com uma data por dia cobrindo todo o período das suas vendas.',
      },
      {
        title: 'Adicionar Colunas de Hierarquia',
        content: 'Agora adicione colunas calculadas à tabela Calendário:\n\nAno = YEAR(Calendario[Date])\nMês Num = MONTH(Calendario[Date])\nMês = FORMAT(Calendario[Date], "MMMM")\nTrimestre = "Q" & CEILING(MONTH(Calendario[Date]), 3) / 3\nDia Semana = WEEKDAY(Calendario[Date], 2)',
      },
      {
        title: 'Marcar como Tabela de Datas',
        content: 'Selecione a tabela Calendário no painel Campos.\nVá em "Ferramentas de Tabela" > "Marcar como Tabela de Datas".\nSelecione a coluna Date como coluna de data.\nClique em OK.',
        tip: 'Você verá um ícone de calendário na tabela após marcá-la.',
      },
      {
        title: 'Criar o Relacionamento',
        content: 'Vá para a visão Modelo (ícone de diagrama na barra lateral).\nArraste o campo Date da tabela Calendário até o campo Data da tabela Vendas.\nUm relacionamento será criado automaticamente (linha entre as tabelas).',
      },
      {
        title: 'Testar com Time Intelligence',
        content: 'Agora você pode criar medidas como:\nVendas YTD = TOTALYTD([Total Vendas], Calendario[Date])\n\nAdd ela a um gráfico com Calendario[Mês] no eixo X para ver o acumulado do ano por mês.',
      },
    ],
  },
  {
    id: 'power-query-intro',
    title: 'Introdução ao Power Query (M)',
    category: 'Iniciante',
    duration: '25 min',
    description: 'Aprenda a usar o Power Query para limpar e transformar dados antes de carregá-los no modelo.',
    tags: ['power query', 'm', 'transformação', 'limpeza'],
    steps: [
      {
        title: 'O que é o Power Query?',
        content: 'O Power Query é o editor de transformação de dados do Power BI. Ele usa a linguagem M para aplicar passos de transformação como:\n• Remover colunas desnecessárias\n• Filtrar linhas\n• Alterar tipos de dados\n• Dividir colunas\n• Combinar tabelas',
      },
      {
        title: 'Abrir o Power Query',
        content: 'Após importar dados, clique em "Transformar Dados" na janela de navegação.\nOu, na faixa "Página Inicial", clique em "Transformar Dados".\nO Editor do Power Query será aberto.',
      },
      {
        title: 'Interface do Power Query',
        content: 'O Power Query tem 4 áreas principais:\n• Painel de Consultas (esquerda): lista suas consultas\n• Grade de Dados (centro): prévia dos dados\n• Configurações (direita): nome e passos aplicados\n• Faixa de Opções (topo): ferramentas de transformação',
        tip: 'Cada ação que você faz gera um novo "Passo Aplicado" que pode ser editado ou removido.',
      },
      {
        title: 'Remover Colunas Desnecessárias',
        content: 'Selecione a(s) coluna(s) a remover (Ctrl+clique para múltiplas).\nClique com botão direito > "Remover Colunas".\nOu: Selecione as colunas que quer MANTER, clique com botão direito > "Remover Outras Colunas".',
      },
      {
        title: 'Alterar Tipos de Dados',
        content: 'Clique no ícone de tipo no cabeçalho da coluna (ABC para texto, 123 para número, etc.).\nEscolha o tipo correto.\nÉ importante ter os tipos corretos:\n• Datas: tipo Data\n• Valores: tipo Número Decimal\n• IDs: tipo Número Inteiro ou Texto',
        tip: 'Sempre verifique os tipos de dados após importar. Erros de tipo causam problemas em fórmulas DAX.',
      },
      {
        title: 'Filtrar Linhas',
        content: 'Clique na seta de filtro no cabeçalho de qualquer coluna.\nEscolha os valores que deseja manter.\nOu use "Filtros de Texto/Número" para condições complexas.',
      },
      {
        title: 'Dividir Coluna por Delimitador',
        content: 'Selecione a coluna a dividir.\nClique em "Transformar" > "Dividir Coluna" > "Por Delimitador".\nEscolha o caractere separador (vírgula, espaço, etc.).\nClique em OK.',
      },
      {
        title: 'Aplicar e Fechar',
        content: 'Após todas as transformações, clique em "Fechar e Aplicar" na faixa de opções.\nOs dados serão carregados no modelo do Power BI com todas as transformações aplicadas.',
      },
    ],
  },

  // ===== INTERMEDIÁRIO =====
  {
    id: 'calculate-contextos',
    title: 'Dominando CALCULATE e Contextos',
    category: 'Intermediário',
    duration: '35 min',
    description: 'Entenda como o CALCULATE funciona com contextos de linha e filtro, o coração do DAX.',
    tags: ['calculate', 'contexto', 'filtro', 'intermediário'],
    steps: [
      {
        title: 'Contexto de Avaliação no DAX',
        content: 'O DAX tem dois tipos de contexto:\n• Contexto de Filtro: filtros ativos do relatório (segmentações, linhas de matriz, etc.)\n• Contexto de Linha: linha atual sendo avaliada (em iteradores e colunas calculadas)\n\nEntender a diferença é fundamental para dominar o DAX.',
      },
      {
        title: 'CALCULATE: Modificando o Contexto',
        content: 'CALCULATE avalia uma expressão em um contexto MODIFICADO.\n\nExemplo:\n\nVendas SP = CALCULATE([Total Vendas], Vendas[Estado] = "SP")\n\nIsso adiciona o filtro Estado="SP" ao contexto atual, independente do que estiver filtrado no relatório.',
        tip: 'CALCULATE é a única função DAX que pode modificar o contexto de filtro.',
      },
      {
        title: 'ALL: Removendo Filtros',
        content: '% do Total = DIVIDE([Total Vendas], CALCULATE([Total Vendas], ALL(Vendas)))\n\nALL(Vendas) remove TODOS os filtros da tabela Vendas, fazendo o denominador sempre ser o total geral, independente da seleção.',
      },
      {
        title: 'ALLEXCEPT: Removendo Filtros Parcialmente',
        content: '% na Categoria = \nDIVIDE(\n    [Total Vendas],\n    CALCULATE([Total Vendas], ALLEXCEPT(Produtos, Produtos[Categoria]))\n)\n\nRemove todos os filtros de Produtos EXCETO Categoria, calculando o % dentro da categoria.',
      },
      {
        title: 'FILTER dentro de CALCULATE',
        content: 'Para condições complexas, use FILTER:\n\nVendas Grandes = \nCALCULATE(\n    [Total Vendas],\n    FILTER(Vendas, Vendas[Valor] > 1000)\n)\n\nFILTER itera a tabela e retorna apenas as linhas que atendem à condição.',
        tip: 'Use filtros booleanos simples (Vendas[Estado] = "SP") ao invés de FILTER quando possível — é mais eficiente.',
      },
      {
        title: 'Múltiplos Filtros no CALCULATE',
        content: 'CALCULATE aceita múltiplos filtros — eles se combinam com AND:\n\nVendas SP Online = \nCALCULATE(\n    [Total Vendas],\n    Vendas[Estado] = "SP",\n    Canal[Tipo] = "Online"\n)\n\nIsso aplica AMBOS os filtros simultaneamente.',
      },
      {
        title: 'Contexto de Linha vs Filtro com RELATED',
        content: 'Em colunas calculadas, há contexto de linha. Para trazer dados de tabelas relacionadas:\n\nCategoria = RELATED(Categorias[Nome])\n\nEm medidas, use CALCULATE para converter contexto de filtro em contexto de linha (iteradores como SUMX fazem isso automaticamente).',
      },
    ],
  },
  {
    id: 'relacionamentos',
    title: 'Modelagem e Relacionamentos no Power BI',
    category: 'Intermediário',
    duration: '30 min',
    description: 'Aprenda a criar um modelo estrela (star schema) e configurar relacionamentos corretamente.',
    tags: ['modelagem', 'relacionamentos', 'star schema', 'dimensões', 'fato'],
    steps: [
      {
        title: 'O Modelo Estrela (Star Schema)',
        content: 'O modelo estrela é a estrutura ideal para Power BI:\n• Tabela Fato: contém os dados transacionais (vendas, pedidos)\n• Tabelas Dimensão: contêm atributos (clientes, produtos, tempo, localização)\n\nO Power BI funciona melhor com este modelo.',
        tip: 'Evite modelos snowflake (dimensões de dimensões) no Power BI — use star schema sempre que possível.',
      },
      {
        title: 'Acessar a Visão de Modelo',
        content: 'Clique no ícone de diagrama na barra lateral esquerda (ou Ctrl+3).\nVocê verá todas as tabelas importadas como cards.\nArranje as tabelas: tabela fato no centro, dimensões ao redor.',
      },
      {
        title: 'Criar Relacionamentos',
        content: 'Arraste a coluna chave da tabela fato (ex: Vendas[ProdutoID]) até a coluna correspondente na tabela dimensão (Produtos[ID]).\nUm relacionamento 1:N é criado (1 produto : N vendas).\nVerifique o tipo de relacionamento e a cardinalidade.',
      },
      {
        title: 'Tipos de Cardinalidade',
        content: '• 1:N (Um para Muitos): mais comum. Ex: 1 produto, muitas vendas\n• 1:1 (Um para Um): duas tabelas com mesma chave\n• N:N (Muitos para Muitos): use com cuidado, pode causar ambiguidades\n\nSempre prefira 1:N para melhor performance.',
      },
      {
        title: 'Direção do Filtro Cruzado',
        content: '• Single (padrão): filtros propagam do lado 1 para o lado N\n• Both: filtros propagam em ambas as direções\n\nUse "Both" com cuidado — pode causar ambiguidades. Prefira Single + CROSSFILTER em DAX quando necessário.',
      },
      {
        title: 'Relacionamentos Inativos',
        content: 'Só pode haver um relacionamento ativo entre duas tabelas. Se precisar de múltiplos relacionamentos (ex: data de pedido e data de entrega), um ficará inativo.\n\nUse USERELATIONSHIP no CALCULATE para ativar o relacionamento inativo:\n\nVendas por DataEntrega = \nCALCULATE(\n    [Total Vendas],\n    USERELATIONSHIP(Vendas[DataEntrega], Calendario[Date])\n)',
      },
      {
        title: 'Verificar o Modelo',
        content: 'Após criar todos os relacionamentos:\n• Verifique que tabelas de dimensão estão no lado 1\n• Verifique que a tabela fato está no lado N\n• Não deve haver relacionamentos em loop\n• Crie medidas de teste para verificar que os filtros propagam corretamente',
      },
    ],
  },
  {
    id: 'time-intelligence',
    title: 'Funções de Time Intelligence',
    category: 'Intermediário',
    duration: '40 min',
    description: 'Domine as principais funções de inteligência de tempo para análises YTD, YoY e comparações temporais.',
    tags: ['time intelligence', 'ytd', 'yoy', 'datas', 'calendário'],
    steps: [
      {
        title: 'Pré-requisitos para Time Intelligence',
        content: 'Para usar funções de Time Intelligence você PRECISA de:\n1. Uma tabela de datas (Calendário) com uma linha por dia\n2. A tabela marcada como "Tabela de Datas"\n3. Sem lacunas no intervalo de datas\n4. Relacionamento entre sua tabela fato e o Calendário',
        tip: 'Se você não tiver uma tabela Calendário, muitas funções de time intelligence não funcionarão.',
      },
      {
        title: 'YTD — Acumulado do Ano',
        content: 'Vendas YTD = TOTALYTD([Total Vendas], Calendario[Date])\n\nOu equivalentemente:\nVendas YTD = CALCULATE([Total Vendas], DATESYTD(Calendario[Date]))\n\nAdicione a um gráfico de linhas com meses no eixo para ver a curva acumulada.',
      },
      {
        title: 'Comparação com Ano Anterior',
        content: '// Vendas do mesmo período do ano passado\nVendas LY = CALCULATE([Total Vendas], SAMEPERIODLASTYEAR(Calendario[Date]))\n\n// Crescimento percentual\nCrescimento YoY% = DIVIDE([Total Vendas] - [Vendas LY], [Vendas LY])\n\n// Delta absoluto\nDelta vs LY = [Total Vendas] - [Vendas LY]',
      },
      {
        title: 'MTD e QTD',
        content: '// Acumulado do mês\nVendas MTD = TOTALMTD([Total Vendas], Calendario[Date])\n\n// Acumulado do trimestre\nVendas QTD = TOTALQTD([Total Vendas], Calendario[Date])\n\nAmbos acumulam desde o início do período (mês/trimestre) até a data selecionada.',
      },
      {
        title: 'DATEADD para Deslocamentos Customizados',
        content: '// 3 meses atrás\nVendas -3M = CALCULATE([Total Vendas], DATEADD(Calendario[Date], -3, MONTH))\n\n// 1 ano atrás\nVendas -1Y = CALCULATE([Total Vendas], DATEADD(Calendario[Date], -1, YEAR))\n\n// 7 dias atrás\nVendas -7D = CALCULATE([Total Vendas], DATEADD(Calendario[Date], -7, DAY))',
      },
      {
        title: 'Rolling Window (Janela Móvel)',
        content: '// Últimos 12 meses sempre\nVendas Rolling 12M = \nCALCULATE(\n    [Total Vendas],\n    DATESINPERIOD(\n        Calendario[Date],\n        LASTDATE(Calendario[Date]),\n        -12,\n        MONTH\n    )\n)\n\nÚtil para eliminar sazonalidade e ver tendência real.',
      },
      {
        title: 'Usando em Visuais',
        content: 'As medidas de time intelligence funcionam melhor em:\n• Gráfico de Linhas: YTD, Rolling, comparações\n• Gráfico de Colunas Agrupadas: Atual vs LY\n• Cartão: MTD, QTD para valores atuais\n• Tabela: todos os valores juntos para análise detalhada\n\nSempre adicione um segmentador de período para o usuário filtrar.',
      },
    ],
  },
  {
    id: 'dax-avancado-patterns',
    title: 'Padrões DAX Avançados',
    category: 'Avançado',
    duration: '60 min',
    description: 'Aprenda padrões avançados de DAX como RANKX, análise de coorte e segmentação dinâmica.',
    tags: ['avançado', 'rankx', 'padrões', 'segmentação', 'coorte'],
    steps: [
      {
        title: 'Padrão RANKX para Rankings',
        content: '// Rank global de produto por receita\nRank Produto = RANKX(ALL(Produtos[Nome]), [Total Vendas], , DESC, Dense)\n\n// Top 10 flag\nIs Top 10 = IF([Rank Produto] <= 10, "Top 10", "Outros")\n\n// Vendas apenas do Top 10\nVendas Top10 = \nCALCULATE(\n    [Total Vendas],\n    TOPN(10, ALL(Produtos), [Total Vendas], DESC)\n)',
      },
      {
        title: 'Padrão de % do Total',
        content: '// % do total geral\n% do Total = DIVIDE([Total Vendas], CALCULATE([Total Vendas], ALL()), 0)\n\n// % dentro da categoria pai\n% da Categoria = \nDIVIDE(\n    [Total Vendas],\n    CALCULATE([Total Vendas], ALLEXCEPT(Produtos, Produtos[Categoria])),\n    0\n)\n\n// % do total selecionado (respeita segmentadores)\n% do Selecionado = DIVIDE([Total Vendas], CALCULATE([Total Vendas], ALLSELECTED()), 0)',
      },
      {
        title: 'Padrão de Segmentação Dinâmica',
        content: '// Tabela de parâmetro de segmentação\n// Crie no modelo: Modelagem > Novo Parâmetro\n// Ou use uma tabela manual de segmentos\n\nFaixa de Valor = \nSWITCH(\n    TRUE(),\n    [Total Vendas] < 1000, "Baixo (< 1k)",\n    [Total Vendas] < 5000, "Médio (1k-5k)",\n    [Total Vendas] < 20000, "Alto (5k-20k)",\n    "Premium (> 20k)"\n)',
      },
      {
        title: 'Padrão Acumulado (Running Total)',
        content: '// Soma acumulada por data\nVendas Acumuladas = \nCALCULATE(\n    [Total Vendas],\n    FILTER(\n        ALL(Calendario[Date]),\n        Calendario[Date] <= MAX(Calendario[Date])\n    )\n)\n\nIsto soma todas as vendas até a data mais recente no contexto atual.',
      },
      {
        title: 'Padrão Same Period + Variação',
        content: '// Template completo de comparação temporal\nVendas Atual = [Total Vendas]\n\nVendas PY = \nCALCULATE([Total Vendas], SAMEPERIODLASTYEAR(Calendario[Date]))\n\nVar Abs = [Vendas Atual] - [Vendas PY]\n\nVar % = DIVIDE([Var Abs], [Vendas PY], BLANK())\n\nIndicador = \nIF([Var %] > 0, "▲", IF([Var %] < 0, "▼", "=")) & \n" " & FORMAT(ABS([Var %]), "0.0%")',
      },
      {
        title: 'Padrão de Clientes Novos vs Recorrentes',
        content: '// Clientes que compraram no período atual mas NÃO no anterior\nClientes Novos = \nVAR ClientesAtuais = VALUES(Vendas[ClienteID])\nVAR ClientesAnteriores = \n    CALCULATETABLE(\n        VALUES(Vendas[ClienteID]),\n        DATEADD(Calendario[Date], -1, YEAR)\n    )\nRETURN\n    COUNTROWS(EXCEPT(ClientesAtuais, ClientesAnteriores))\n\n// Clientes Recorrentes: compraram em ambos os períodos\nClientes Recorrentes = \nVAR ClientesAtuais = VALUES(Vendas[ClienteID])\nVAR ClientesAnteriores = \n    CALCULATETABLE(\n        VALUES(Vendas[ClienteID]),\n        DATEADD(Calendario[Date], -1, YEAR)\n    )\nRETURN\n    COUNTROWS(INTERSECT(ClientesAtuais, ClientesAnteriores))',
      },
      {
        title: 'Row-Level Security (RLS)',
        content: 'Para restringir dados por usuário:\n\n1. Vá em "Modelagem" > "Gerenciar Funções"\n2. Clique em "Criar" e dê um nome à função (ex: "Vendedor")\n3. Na tabela de usuários, adicione o filtro:\n   [Email] = USERPRINCIPALNAME()\n4. Clique em "Salvar"\n5. Para testar: "Modelagem" > "Exibir como" > selecione a função\n\nApós publicar no Power BI Service, associe os usuários às funções em Segurança do dataset.',
      },
    ],
  },
  {
    id: 'performance-otimizacao',
    title: 'Otimização de Performance no Power BI',
    category: 'Avançado',
    duration: '45 min',
    description: 'Aprenda técnicas para melhorar a performance de relatórios com grandes volumes de dados.',
    tags: ['performance', 'otimização', 'vertipaq', 'directquery'],
    steps: [
      {
        title: 'Entendendo o Motor Vertipaq',
        content: 'O Power BI usa o motor Vertipaq (armazenamento em coluna, em memória) para dados importados. Ele comprime dados por coluna e é altamente eficiente para agregações.\n\nFatores que afetam a compressão:\n• Cardinalidade baixa = melhor compressão\n• Tipos de dados corretos = menos memória\n• Remover colunas não usadas = menos tamanho',
      },
      {
        title: 'Medir Performance com DAX Studio',
        content: 'Baixe o DAX Studio (daxstudio.org) — ferramenta gratuita para:\n• Executar e medir tempo de fórmulas DAX\n• Ver o plano de execução\n• Analisar consultas Storage Engine vs Formula Engine\n\nUse o Performance Analyzer no Power BI (Exibir > Performance Analyzer) para ver o tempo de cada visual.',
      },
      {
        title: 'Boas Práticas de Modelo',
        content: '✅ Remova colunas não utilizadas no Power Query\n✅ Use Import Mode ao invés de DirectQuery quando possível\n✅ Crie relacionamentos 1:N (evite N:N)\n✅ Use tipos de dados corretos (int ao invés de decimal quando possível)\n✅ Evite colunas calculadas quando uma medida resolve\n✅ Crie uma tabela Calendário ao invés de usar datas da tabela fato',
      },
      {
        title: 'Boas Práticas de DAX',
        content: '✅ Use variáveis (VAR) para reutilizar cálculos\n✅ Prefira filtros booleanos diretos a FILTER quando possível\n✅ Use CALCULATE com filtros simples ao invés de FILTER iterando a tabela toda\n✅ Evite funções de texto em filtros (lento)\n✅ Use DIVIDE ao invés de IF para divisões\n✅ Prefira SELECTEDVALUE ao invés de IF(HASONEVALUE(...))',
      },
      {
        title: 'Importar vs DirectQuery',
        content: 'Import Mode:\n✅ Mais rápido (dados em memória)\n✅ Todas as funções DAX disponíveis\n❌ Dados podem ficar desatualizados (refresh necessário)\n❌ Limite de tamanho\n\nDirectQuery:\n✅ Dados sempre atualizados\n✅ Sem limite de tamanho\n❌ Mais lento (consulta o banco a cada interação)\n❌ Funções DAX limitadas',
      },
      {
        title: 'Agregações e Tabelas de Resumo',
        content: 'Para grandes volumes, crie tabelas de resumo no Power Query:\n\n// Power Query M\nResumoMensal = \nTable.Group(\n    Source,\n    {"Ano", "Mês", "Produto"},\n    {{"TotalVendas", each List.Sum([Valor]), type number}}\n)\n\nIsso reduz drasticamente o número de linhas que o Vertipaq precisa processar.',
      },
    ],
  },
  {
    id: 'dashboard-executivo',
    title: 'Criando um Dashboard Executivo',
    category: 'Intermediário',
    duration: '50 min',
    description: 'Construa um dashboard executivo completo com KPIs, gráficos e análises temporais.',
    tags: ['dashboard', 'executivo', 'kpi', 'design', 'relatório'],
    steps: [
      {
        title: 'Planejamento do Dashboard',
        content: 'Antes de criar qualquer visual, planeje:\n• Público-alvo: executivos precisam de visão resumida, operadores de detalhes\n• KPIs principais: defina 3-5 métricas críticas\n• Hierarquia visual: KPIs no topo, gráficos no meio, tabelas na base\n• Paleta de cores: use no máximo 3 cores principais',
      },
      {
        title: 'Criar a Página de KPIs',
        content: 'Adicione 4 Cards no topo da página:\n• Receita Total do Período\n• Crescimento vs Período Anterior (%)\n• Número de Clientes\n• Ticket Médio\n\nFormate cada card com:\n• Título claro\n• Valor principal grande\n• Variação vs período anterior (com formatação condicional)',
      },
      {
        title: 'Adicionar Gráfico de Tendência',
        content: 'Gráfico de Linhas mostrando evolução temporal:\n• Eixo X: Calendário[Data] (nível de Mês)\n• Valores: Receita Total, Receita LY, Receita YTD\n• Adicione rótulos de dados nos pontos principais\n• Use cores diferentes e consistentes para cada linha',
      },
      {
        title: 'Análise por Dimensão',
        content: 'Adicione gráfico de barras horizontais:\n• Eixo Y: Top 10 Produtos/Categorias\n• Valor X: Receita Total\n• Ordene por valor decrescente\n• Adicione rótulos de dados\n\nAdicione um mapa (se tiver dados geográficos):\n• Localização: Estado ou Cidade\n• Tamanho: Receita Total',
      },
      {
        title: 'Segmentadores (Filtros)',
        content: 'Adicione segmentadores na parte superior ou lateral:\n• Período: segmentador de datas com estilo de intervalo\n• Categoria: segmentador de lista\n• Região: segmentador de lista\n\nConfigure "Seleção Única" para período temporal para evitar comparações estranhas.',
      },
      {
        title: 'Formatação e Tema',
        content: 'Aplicar um tema consistente:\n1. Exibir > Temas > Personalizar tema atual\n2. Ou baixe temas em community.powerbi.com/t5/Themes-Gallery\n\nDicas de design:\n• Fundo levemente escuro para o dashboard\n• Cards com fundo branco/claro\n• Use bordas sutis para separar seções\n• Títulos em fonte maior e em negrito',
      },
      {
        title: 'Botões e Navegação',
        content: 'Para múltiplas páginas com botões de navegação:\n1. Inserir > Botão > em branco\n2. Clique com botão direito > Ação > Navegação de Página\n3. Selecione a página de destino\n4. Formate o botão com texto/ícone\n\nCrie um menu lateral para facilitar a navegação.',
      },
      {
        title: 'Publicar no Power BI Service',
        content: '1. Clique em "Publicar" na faixa "Página Inicial"\n2. Faça login com sua conta Microsoft\n3. Selecione o workspace de destino\n4. O relatório estará disponível em app.powerbi.com\n5. Configure refresh automático em Conjuntos de Dados > Agendar Atualização',
      },
    ],
  },
];

export const tutorialCategories = ['Iniciante', 'Intermediário', 'Avançado'];

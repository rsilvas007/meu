import React, { useState, useRef, useEffect } from 'react'
import { MessageSquare, Send, Bot, User, Lightbulb, RotateCcw } from 'lucide-react'
import DAXCode from '../components/DAXCode'
import StepByStep from '../components/StepByStep'

// Knowledge base for answering questions
const knowledgeBase = {
  'tabela calendário': {
    answer: `Para criar uma Tabela Calendário no Power BI, siga estes passos:\n\n**1. Criar a tabela:**\nVá em "Modelagem" → "Nova Tabela" e use:`,
    code: `Calendario =
ADDCOLUMNS(
    CALENDAR(DATE(2020,1,1), DATE(2025,12,31)),
    "Ano", YEAR([Date]),
    "Mês Num", MONTH([Date]),
    "Mês", FORMAT([Date], "MMMM"),
    "Mês Abrev", FORMAT([Date], "MMM"),
    "Trimestre", "Q" & CEILING(MONTH([Date]), 3)/3,
    "Semana", WEEKNUM([Date]),
    "Dia Semana Num", WEEKDAY([Date], 2),
    "Dia Semana", FORMAT([Date], "DDDD"),
    "Ano-Mês", FORMAT([Date], "YYYY-MM"),
    "É Final de Semana", IF(WEEKDAY([Date], 2) >= 6, TRUE, FALSE)
)`,
    steps: [
      'Vá em "Modelagem" → "Nova Tabela"',
      'Cole o código DAX acima',
      'Pressione Enter',
      'Selecione a tabela Calendario no painel Campos',
      'Vá em "Ferramentas de Tabela" → "Marcar como Tabela de Datas"',
      'Selecione a coluna "Date" como coluna de data',
      'Crie relacionamento com a tabela fato: arraste Calendario[Date] para a coluna de data da tabela fato',
    ],
    type: 'dax',
  },
  'ytd': {
    answer: 'Para criar uma medida YTD (Year-To-Date / Acumulado do Ano), você precisa de uma tabela Calendário marcada como tabela de datas. Depois use:',
    code: `Receita YTD = TOTALYTD([Receita Total], Calendario[Date])

// Ou equivalentemente:
Receita YTD =
CALCULATE(
    [Receita Total],
    DATESYTD(Calendario[Date])
)`,
    steps: [
      'Certifique-se de ter uma tabela Calendário marcada como "Tabela de Datas"',
      'Crie primeiro a medida base: Receita Total = SUM(Vendas[Valor])',
      'Crie a medida YTD: Nova Medida → Cole o código acima',
      'Pressione Enter',
      'Use em um gráfico de linhas com o mês no eixo X para ver o acumulado',
    ],
    type: 'dax',
  },
  'yoy': {
    answer: 'Para calcular crescimento Ano a Ano (Year-over-Year), você precisa comparar o período atual com o mesmo período do ano anterior:',
    code: `// Passo 1: Vendas do mesmo período do ano anterior
Vendas LY =
CALCULATE(
    [Receita Total],
    SAMEPERIODLASTYEAR(Calendario[Date])
)

// Passo 2: Variação absoluta
Var vs LY = [Receita Total] - [Vendas LY]

// Passo 3: Percentual de crescimento
Crescimento YoY% =
VAR Atual = [Receita Total]
VAR Anterior = [Vendas LY]
RETURN DIVIDE(Atual - Anterior, Anterior, BLANK())`,
    steps: [
      'Crie as 3 medidas acima em sequência',
      'Formate "Crescimento YoY%" como Porcentagem',
      'Em um gráfico de colunas agrupadas, adicione Receita Total e Vendas LY para comparar visualmente',
      'Use Crescimento YoY% em um cartão com ícone condicional para destacar crescimento/queda',
    ],
    type: 'dax',
  },
  'calculate': {
    answer: 'CALCULATE é a função mais importante do DAX. Ela avalia uma expressão em um contexto de filtro modificado:\n\n`CALCULATE(expressão, filtro1, filtro2, ...)`\n\nExemplos práticos:',
    code: `// Vendas apenas de SP
Vendas SP = CALCULATE([Receita Total], Vendas[Estado] = "SP")

// % do total (ALL remove filtros)
% do Total =
DIVIDE(
    [Receita Total],
    CALCULATE([Receita Total], ALL()),
    0
)

// Vendas online em SP (múltiplos filtros = AND)
Vendas Online SP =
CALCULATE(
    [Receita Total],
    Vendas[Estado] = "SP",
    Canal[Tipo] = "Online"
)

// Vendas excluindo devoluções
Vendas Líquidas =
CALCULATE(
    [Receita Total],
    NOT Pedidos[Status] = "Devolvido"
)`,
    steps: [
      'CALCULATE substitui filtros: Vendas[Estado] = "SP" substitui qualquer filtro de Estado ativo',
      'Para ADICIONAR um filtro (sem remover os existentes), use KEEPFILTERS',
      'ALL() remove TODOS os filtros da tabela para o denominador do %',
      'Múltiplos filtros se combinam com AND automaticamente',
    ],
    type: 'dax',
  },
  'relacionamento': {
    answer: 'Para criar relacionamentos no Power BI:\n\n**Modelo Estrela (Star Schema)** é o padrão recomendado:\n• Tabela Fato (transações) no centro\n• Tabelas Dimensão (produtos, clientes, datas) ao redor',
    code: `// Verificar relacionamentos em DAX:
// Use RELATED para trazer dados da dimensão para a fato
Categoria Produto = RELATED(Produtos[Categoria])

// Use RELATEDTABLE no lado "um" para contar relacionados
Qtd Pedidos por Cliente = COUNTROWS(RELATEDTABLE(Pedidos))

// Para relacionamento inativo, use USERELATIONSHIP
Vendas por Data Entrega =
CALCULATE(
    [Receita Total],
    USERELATIONSHIP(Pedidos[DataEntrega], Calendario[Date])
)`,
    steps: [
      'Vá para a visão Modelo (ícone de diagrama na barra lateral)',
      'Arraste a coluna chave da tabela fato para a coluna correspondente na dimensão',
      'Verifique a cardinalidade: 1 (dimensão) → N (fato)',
      'A direção de filtro padrão (Single) propaga do lado 1 para o lado N',
      'Evite relacionamentos N:N — use uma tabela ponte se necessário',
    ],
    type: 'explanation',
  },
  'power query': {
    answer: 'O Power Query é o editor de transformação de dados do Power BI. Exemplos de transformações M comuns:',
    code: `// Filtrar linhas
Filtrado = Table.SelectRows(Source, each [Status] = "Ativo")

// Adicionar coluna calculada
ComReceita = Table.AddColumn(Source, "Receita", each [Qtd] * [Preco])

// Agrupar por
Resumo = Table.Group(Source, {"Produto"}, {
    {"Total", each List.Sum([Valor]), type number}
})

// Remover nulos
SemNulos = Table.SelectRows(Source, each [Valor] <> null)

// Alterar tipo
TiposCorretos = Table.TransformColumnTypes(Source, {
    {"Data", type date},
    {"Valor", type number}
})`,
    steps: [
      'Abra o Power Query: "Início" → "Transformar Dados"',
      'Use o menu "Transformar" para transformações visuais',
      'Clique em "Exibir" → "Editor Avançado" para ver/editar o código M completo',
      'Cada ação gera um novo passo em "Etapas Aplicadas" (painel direito)',
      'Ao terminar, clique em "Fechar e Aplicar"',
    ],
    type: 'm',
  },
  'medida vs coluna': {
    answer: '**Medida vs Coluna Calculada — quando usar cada uma?**\n\n**Medidas:**\n• Calculadas em tempo de consulta (dinâmicas)\n• Respondem a filtros e segmentadores\n• Não ocupam memória permanente\n• Use para KPIs, totais, percentuais, time intelligence\n\n**Colunas Calculadas:**\n• Calculadas quando os dados são carregados (estáticas)\n• Calculadas linha por linha (contexto de linha)\n• Ocupam memória (aumentam o tamanho do modelo)\n• Use para atributos, categorias, chaves de relacionamento',
    code: `// Medida (calculada por contexto):
Total Vendas = SUM(Vendas[Valor])  // Muda com filtros!

// Coluna Calculada (calculada por linha):
Categoria Valor =
SWITCH(
    TRUE(),
    Vendas[Valor] < 100, "Baixo",
    Vendas[Valor] < 1000, "Médio",
    "Alto"
)  // Fixo na tabela, não muda com filtros`,
    steps: [
      'Para criar uma MEDIDA: clique com botão direito na tabela → "Nova Medida"',
      'Para criar uma COLUNA: clique com botão direito na tabela → "Nova Coluna"',
      'Regra geral: prefira medidas sempre que possível',
      'Use colunas calculadas apenas quando precisar usar o valor como dimensão (filtro, eixo, agrupamento)',
    ],
    type: 'explanation',
  },
  'rls': {
    answer: '**Row-Level Security (RLS)** permite restringir quais dados cada usuário vê no relatório publicado.',
    code: `// Na função de RLS, filtre pela tabela de usuários:
// (no Manage Roles, na tabela de Usuários ou Vendedores)
[Email] = USERPRINCIPALNAME()

// Ou para hierarquias:
[Regiao] = LOOKUPVALUE(
    Usuarios[Regiao],
    Usuarios[Email],
    USERPRINCIPALNAME()
)`,
    steps: [
      'Vá em "Modelagem" → "Gerenciar Funções"',
      'Clique em "Criar" e dê nome à função (ex: "Vendedor")',
      'Selecione a tabela e adicione o filtro DAX',
      'Use [Email] = USERPRINCIPALNAME() para filtrar pelo usuário logado',
      'Salve e teste: "Modelagem" → "Exibir como Funções"',
      'Publique no Power BI Service',
      'Em "Configurações do Dataset" → "Segurança", atribua usuários às funções',
    ],
    type: 'dax',
  },
  'formatar': {
    answer: 'Para formatar medidas no Power BI, selecione a medida e use o painel "Ferramentas de Medida":\n\n• **Porcentagem**: formato %, casas decimais\n• **Moeda**: R$ ou outro símbolo\n• **Número**: separador de milhar, casas decimais\n\nPara formatos customizados em DAX, use FORMAT():',
    code: `// Formatar como moeda brasileira em texto
Receita Formatada =
FORMAT([Receita Total], "R$ #,##0.00")

// Formatar data
Data Formatada =
FORMAT(TODAY(), "DD/MM/YYYY")

// Formatar com indicador de variação
Variação Formatada =
IF([Crescimento YoY%] >= 0,
    "▲ " & FORMAT([Crescimento YoY%], "0.0%"),
    "▼ " & FORMAT(ABS([Crescimento YoY%]), "0.0%")
)`,
    steps: [
      'Selecione a medida no painel Campos',
      'Na faixa "Ferramentas de Medida", use o campo "Formato"',
      'Para moeda: selecione "Moeda" e ajuste o símbolo',
      'Para porcentagem: selecione "Porcentagem" (multiplica por 100 automaticamente)',
      'Para número com separador: "Número" → ative "Separador de milhar"',
      'Para formatos customizados, crie uma medida de texto com FORMAT()',
    ],
    type: 'dax',
  },
}

function getResponse(message) {
  const lower = message.toLowerCase()

  // Find matching knowledge
  for (const [key, data] of Object.entries(knowledgeBase)) {
    if (lower.includes(key) ||
        key.split(' ').every(word => lower.includes(word))) {
      return data
    }
  }

  // Generic responses
  if (lower.includes('olá') || lower.includes('oi') || lower.includes('help') || lower.includes('ajuda')) {
    return {
      answer: 'Olá! Sou o PowerBI Assistant. Posso te ajudar com:\n\n• **DAX**: medidas, colunas calculadas, funções\n• **Power Query (M)**: transformações de dados\n• **Modelagem**: relacionamentos, star schema\n• **Time Intelligence**: YTD, YoY, MTD, rolling windows\n• **Visualizações**: gráficos, filtros, formatação\n\nFaça uma pergunta específica para receber código e instruções detalhadas!',
      type: 'explanation',
    }
  }

  if (lower.includes('sum') || lower.includes('soma')) {
    return {
      answer: 'A função SUM é a mais básica para agregar valores:',
      code: `// SUM simples
Total Vendas = SUM(Vendas[Valor])

// SUMX para expressões por linha
Receita = SUMX(Vendas, Vendas[Quantidade] * Vendas[Preco])`,
      steps: [
        'Nova Medida → Digite: Total = SUM(Tabela[Coluna])',
        'Use SUM para somar uma coluna diretamente',
        'Use SUMX quando precisar calcular uma expressão por linha antes de somar',
      ],
      type: 'dax',
    }
  }

  return {
    answer: `Não encontrei uma resposta específica para "${message}". Tente perguntar sobre:\n\n• Tabela Calendário\n• YTD, YoY, MTD\n• CALCULATE e contextos\n• Relacionamentos e modelagem\n• Power Query / M\n• Medida vs Coluna calculada\n• Row-Level Security (RLS)\n• Formatar medidas\n\nOu use as seções do menu para explorar funções, medidas e tutoriais!`,
    type: 'explanation',
  }
}

const suggestedQuestions = [
  'Como criar uma tabela calendário?',
  'Como calcular YTD no DAX?',
  'Como funciona o CALCULATE?',
  'Diferença entre medida e coluna calculada?',
  'Como criar crescimento YoY?',
  'O que é Row-Level Security?',
  'Como usar Power Query?',
  'Como formatar medidas?',
]

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Olá! Sou o PowerBI Assistant. Posso te ajudar com DAX, Power Query (M), modelagem, visualizações e boas práticas.\n\nFaça uma pergunta ou escolha um dos tópicos sugeridos abaixo!',
      type: 'explanation',
    },
  ])
  const [input, setInput] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = (text) => {
    const msg = text || input.trim()
    if (!msg) return

    setMessages(prev => [...prev, { role: 'user', text: msg }])
    setInput('')

    setTimeout(() => {
      const response = getResponse(msg)
      setMessages(prev => [...prev, { role: 'assistant', ...response }])
    }, 400)
  }

  const reset = () => {
    setMessages([{
      role: 'assistant',
      text: 'Conversa reiniciada! Como posso te ajudar com Power BI?',
      type: 'explanation',
    }])
  }

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="section-title">Consultor Chat</h1>
          <p className="section-subtitle">Tire dúvidas sobre DAX, M, modelagem e Power BI.</p>
        </div>
        <button onClick={reset} className="btn-secondary text-xs py-1.5 px-3">
          <RotateCcw size={12} /> Limpar
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
              msg.role === 'assistant' ? 'bg-pbi-yellow' : 'bg-pbi-blue'
            }`}>
              {msg.role === 'assistant'
                ? <Bot size={16} className="text-gray-900" />
                : <User size={16} className="text-white" />}
            </div>
            <div className={`max-w-[80%] space-y-3 ${msg.role === 'user' ? 'items-end' : ''}`}>
              <div className={`rounded-xl p-4 text-sm ${
                msg.role === 'user'
                  ? 'bg-pbi-blue text-white ml-auto'
                  : 'bg-pbi-card border border-pbi-border text-pbi-text'
              }`}>
                <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
              </div>

              {msg.code && (
                <DAXCode code={msg.code} language={msg.type === 'm' ? 'm' : 'dax'} />
              )}

              {msg.steps && msg.steps.length > 0 && (
                <div className="rounded-xl border border-pbi-blue/30 bg-blue-950/20 p-4">
                  <p className="text-pbi-blue text-xs font-semibold mb-3">Passos para aplicar:</p>
                  <ol className="space-y-2">
                    {msg.steps.map((step, si) => (
                      <li key={si} className="flex gap-2 text-xs text-pbi-muted">
                        <span className="flex-shrink-0 w-5 h-5 bg-pbi-yellow/20 text-pbi-yellow rounded-full flex items-center justify-center font-bold text-xs">{si+1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div className="flex flex-wrap gap-2 mb-3">
        {suggestedQuestions.slice(0, 4).map((q, i) => (
          <button
            key={i}
            onClick={() => sendMessage(q)}
            className="badge bg-pbi-card border border-pbi-border text-pbi-muted hover:text-white hover:border-pbi-yellow/50 cursor-pointer transition-colors text-xs"
          >
            <Lightbulb size={10} className="mr-1" /> {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-3">
        <input
          className="flex-1 bg-pbi-card border border-pbi-border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-pbi-yellow transition-colors"
          placeholder="Faça uma pergunta sobre DAX, Power Query, modelagem..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
        />
        <button
          onClick={() => sendMessage()}
          disabled={!input.trim()}
          className="btn-primary px-4 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  )
}

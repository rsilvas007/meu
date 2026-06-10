import React, { useState } from 'react'
import { Copy, Check } from 'lucide-react'

function highlightDAX(code) {
  if (!code) return ''
  const keywords = ['CALCULATE', 'FILTER', 'ALL', 'ALLEXCEPT', 'VALUES', 'DISTINCT', 'RELATED', 'RELATEDTABLE',
    'SUMMARIZE', 'SUMMARIZECOLUMNS', 'ADDCOLUMNS', 'SELECTCOLUMNS', 'UNION', 'INTERSECT', 'EXCEPT',
    'IF', 'SWITCH', 'AND', 'OR', 'NOT', 'IN', 'TRUE', 'FALSE', 'BLANK', 'VAR', 'RETURN',
    'EARLIER', 'EARLIEST', 'USERELATIONSHIP', 'CROSSFILTER', 'KEEPFILTERS', 'REMOVEFILTERS',
    'DIVIDE', 'IFERROR', 'ISERROR', 'ISBLANK', 'HASONEVALUE', 'HASONEFILTER', 'ISFILTERED',
    'CONTAINS', 'CONTAINSROW', 'LOOKUPVALUE', 'FIRSTNONBLANK', 'LASTNONBLANK',
    'DATEADD', 'DATESYTD', 'DATESMTD', 'DATESQTD', 'SAMEPERIODLASTYEAR', 'PREVIOUSYEAR',
    'PREVIOUSQUARTER', 'PREVIOUSMONTH', 'NEXTDAY', 'NEXTYEAR', 'DATESINPERIOD',
    'TOTALYTD', 'TOTALMTD', 'TOTALQTD', 'PARALLELPERIOD', 'DATESBETWEEN', 'DATESINPERIOD',
  ]
  const functions = ['SUM', 'SUMX', 'AVERAGE', 'AVERAGEX', 'COUNT', 'COUNTA', 'COUNTX', 'COUNTROWS',
    'COUNTBLANK', 'DISTINCTCOUNT', 'MIN', 'MINX', 'MAX', 'MAXX', 'RANK', 'RANKX',
    'CONCATENATE', 'CONCATENATEX', 'FORMAT', 'LEFT', 'RIGHT', 'MID', 'LEN', 'TRIM', 'UPPER', 'LOWER',
    'SEARCH', 'FIND', 'SUBSTITUTE', 'REPLACE', 'TEXT', 'VALUE', 'INT', 'ROUND', 'ROUNDUP',
    'ROUNDDOWN', 'ABS', 'SQRT', 'POWER', 'MOD', 'CEILING', 'FLOOR', 'LOG', 'LOG10', 'EXP',
    'YEAR', 'MONTH', 'DAY', 'HOUR', 'MINUTE', 'SECOND', 'DATE', 'TIME', 'NOW', 'TODAY',
    'WEEKDAY', 'WEEKNUM', 'EOMONTH', 'EDATE', 'DATEDIFF', 'CALENDAR', 'CALENDARAUTO',
    'PERCENTILEX.INC', 'PERCENTILEX.EXC', 'STDEV.S', 'STDEV.P', 'VAR.S', 'VAR.P',
    'GEOMEAN', 'GEOMEANX', 'MEDIAN', 'MEDIANX', 'TOPN', 'SAMPLE', 'GENERATE', 'GENERATESERIES',
    'NATURALINNERJOIN', 'NATURALLEFTOUTERJOIN', 'TREATAS', 'ALLCROSSFILTERED',
  ]

  let result = code
    .replace(/\/\/.*/g, match => `<span class="dax-comment">${match}</span>`)
    .replace(/"([^"]*)"/g, `<span class="dax-string">"$1"</span>`)
    .replace(/\b(\d+\.?\d*)\b/g, `<span class="dax-number">$1</span>`)

  keywords.forEach(kw => {
    result = result.replace(new RegExp(`\\b(${kw})\\b`, 'g'), `<span class="dax-keyword">$1</span>`)
  })
  functions.forEach(fn => {
    result = result.replace(new RegExp(`\\b(${fn})\\b`, 'g'), `<span class="dax-function">$1</span>`)
  })

  return result
}

export default function DAXCode({ code, title, language = 'dax' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-xl border border-pbi-border overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-pbi-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/70"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/70"></div>
          </div>
          {title && <span className="text-pbi-muted text-xs ml-2">{title}</span>}
          <span className="text-pbi-border text-xs ml-1 uppercase">{language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-pbi-muted hover:text-white transition-colors px-2 py-1 rounded bg-slate-800 hover:bg-slate-700"
        >
          {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
          {copied ? 'Copiado!' : 'Copiar'}
        </button>
      </div>
      <div className="code-block rounded-none border-0">
        {language === 'dax'
          ? <span dangerouslySetInnerHTML={{ __html: highlightDAX(code) }} />
          : <span className="text-blue-300">{code}</span>
        }
      </div>
    </div>
  )
}

import Papa from 'papaparse'
import * as XLSX from 'xlsx'

/**
 * Parse uploaded file and return { headers, rows, rawData }
 */
export async function parseFile(file) {
  const ext = file.name.split('.').pop().toLowerCase()

  switch (ext) {
    case 'csv':
      return parseCsv(file)
    case 'tsv':
      return parseCsv(file, '\t')
    case 'xlsx':
    case 'xls':
      return parseExcel(file)
    case 'json':
      return parseJson(file)
    default:
      throw new Error(`Formato .${ext} não suportado para análise automática. Importe manualmente no Power BI Desktop.`)
  }
}

function parseCsv(file, delimiter = undefined) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      delimiter,
      complete: (result) => {
        if (result.errors.length && !result.data.length) {
          reject(new Error('Erro ao analisar CSV: ' + result.errors[0].message))
          return
        }
        const headers = result.meta.fields || []
        const rows = result.data
        resolve({ headers, rows, totalRows: rows.length, format: 'CSV' })
      },
      error: (error) => reject(error),
    })
  })
}

function parseExcel(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result)
        const workbook = XLSX.read(data, { type: 'array' })

        // Get first sheet
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' })

        if (!jsonData.length) {
          reject(new Error('Planilha vazia'))
          return
        }

        // First row is headers
        const rawHeaders = jsonData[0].map((h) => String(h).trim())
        const headers = rawHeaders.filter(Boolean)

        const rows = jsonData.slice(1).map((row) => {
          const obj = {}
          headers.forEach((h, i) => {
            obj[h] = row[i] !== undefined ? row[i] : ''
          })
          return obj
        }).filter(row => Object.values(row).some(v => v !== '' && v !== null && v !== undefined))

        resolve({
          headers,
          rows,
          totalRows: rows.length,
          format: 'Excel',
          sheets: workbook.SheetNames,
        })
      } catch (err) {
        reject(new Error('Erro ao analisar Excel: ' + err.message))
      }
    }
    reader.onerror = () => reject(new Error('Erro ao ler arquivo'))
    reader.readAsArrayBuffer(file)
  })
}

function parseJson(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target.result)
        let rows = []

        if (Array.isArray(json)) {
          rows = json
        } else if (typeof json === 'object') {
          // Try to find first array property
          const arrayProp = Object.values(json).find(Array.isArray)
          if (arrayProp) {
            rows = arrayProp
          } else {
            rows = [json]
          }
        }

        if (!rows.length) {
          reject(new Error('JSON sem dados em array'))
          return
        }

        // Flatten nested objects one level
        rows = rows.map(row => flattenObject(row))
        const headers = [...new Set(rows.flatMap(r => Object.keys(r)))]

        resolve({ headers, rows, totalRows: rows.length, format: 'JSON' })
      } catch (err) {
        reject(new Error('Erro ao analisar JSON: ' + err.message))
      }
    }
    reader.onerror = () => reject(new Error('Erro ao ler arquivo'))
    reader.readAsText(file)
  })
}

function flattenObject(obj, prefix = '', maxDepth = 2, depth = 0) {
  const result = {}
  for (const key in obj) {
    const val = obj[key]
    const newKey = prefix ? `${prefix}.${key}` : key
    if (depth < maxDepth && typeof val === 'object' && val !== null && !Array.isArray(val)) {
      Object.assign(result, flattenObject(val, newKey, maxDepth, depth + 1))
    } else {
      result[newKey] = Array.isArray(val) ? JSON.stringify(val) : val
    }
  }
  return result
}

export const SUPPORTED_FORMATS = [
  { ext: 'xlsx, xls', label: 'Microsoft Excel', icon: '📊', category: 'Arquivo' },
  { ext: 'csv, tsv', label: 'Texto / CSV', icon: '📄', category: 'Arquivo' },
  { ext: 'json', label: 'JSON', icon: '{ }', category: 'Arquivo' },
  { ext: 'xml', label: 'XML', icon: '🗂️', category: 'Arquivo' },
  { ext: 'pdf', label: 'PDF (tabelas)', icon: '📋', category: 'Arquivo' },
  { ext: 'txt', label: 'Texto Fixo / Delimitado', icon: '📝', category: 'Arquivo' },
  { ext: 'parquet', label: 'Apache Parquet', icon: '⚡', category: 'Arquivo' },
  { ext: 'accdb, mdb', label: 'Microsoft Access', icon: '🗄️', category: 'Banco de Dados' },
  { ext: 'sql', label: 'SQL Server', icon: '🛢️', category: 'Banco de Dados' },
  { ext: 'odata', label: 'OData Feed', icon: '🌐', category: 'Serviço Online' },
  { ext: 'sharepoint', label: 'SharePoint Lists', icon: '📂', category: 'Serviço Online' },
  { ext: 'dynamics', label: 'Dynamics 365', icon: '⚙️', category: 'Serviço Online' },
  { ext: 'salesforce', label: 'Salesforce', icon: '☁️', category: 'Serviço Online' },
  { ext: 'google-analytics', label: 'Google Analytics', icon: '📈', category: 'Serviço Online' },
  { ext: 'azure', label: 'Azure SQL / Blob Storage', icon: '🔷', category: 'Azure' },
  { ext: 'fabric', label: 'Microsoft Fabric / OneLake', icon: '🏭', category: 'Azure' },
  { ext: 'rest-api', label: 'API REST (Web)', icon: '🔗', category: 'Serviço Online' },
  { ext: 'mysql', label: 'MySQL', icon: '🐬', category: 'Banco de Dados' },
  { ext: 'postgresql', label: 'PostgreSQL', icon: '🐘', category: 'Banco de Dados' },
  { ext: 'oracle', label: 'Oracle Database', icon: '🔴', category: 'Banco de Dados' },
  { ext: 'teradata', label: 'Teradata', icon: '💾', category: 'Banco de Dados' },
]

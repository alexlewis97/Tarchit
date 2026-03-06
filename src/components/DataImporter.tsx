import React, { useRef } from 'react'
import { DataRow } from '../types'

interface Props {
  onImport: (data: DataRow[]) => void
}

function parseCsv(text: string): DataRow[] {
  const lines = text.trim().split('\n')
  if (lines.length < 2) return []
  const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''))
  return lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''))
    const row: DataRow = {}
    headers.forEach((h, i) => {
      const v = values[i] ?? ''
      if (v === '' || v.toLowerCase() === 'null') row[h] = null
      else if (v === 'true') row[h] = true
      else if (v === 'false') row[h] = false
      else if (!isNaN(Number(v)) && v !== '') row[h] = Number(v)
      else row[h] = v
    })
    return row
  })
}

const DataImporter: React.FC<Props> = ({ onImport }) => {
  const fileRef = useRef<HTMLInputElement>(null)
  const [jsonText, setJsonText] = React.useState('')

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const text = reader.result as string
      if (file.name.endsWith('.json')) {
        try {
          onImport(JSON.parse(text))
        } catch { alert('Invalid JSON file') }
      } else {
        const rows = parseCsv(text)
        if (rows.length > 0) onImport(rows)
        else alert('Could not parse CSV')
      }
    }
    reader.readAsText(file)
  }

  const handlePaste = () => {
    try {
      const data = JSON.parse(jsonText)
      if (Array.isArray(data)) onImport(data)
      else alert('JSON must be an array of objects')
    } catch { alert('Invalid JSON') }
  }

  return (
    <div className="data-importer">
      <div className="import-row">
        <label className="import-label">
          ייבוא קובץ (CSV / JSON):
          <input ref={fileRef} type="file" accept=".csv,.json" onChange={handleFile} />
        </label>
      </div>
      <div className="import-row">
        <textarea
          className="import-textarea"
          placeholder='הדבק JSON כאן... [{"field":"value"}, ...]'
          value={jsonText}
          onChange={e => setJsonText(e.target.value)}
          rows={4}
          dir="ltr"
          aria-label="Paste JSON data"
        />
        <button className="import-btn" onClick={handlePaste}>ייבא JSON</button>
      </div>
    </div>
  )
}

export default DataImporter

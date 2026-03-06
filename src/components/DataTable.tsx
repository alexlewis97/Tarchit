import React from 'react'
import { DataRow } from '../types'

interface Props {
  rows: DataRow[]
  title: string
}

const DataTable: React.FC<Props> = ({ rows, title }) => {
  if (rows.length === 0) {
    return (
      <div className="data-table-container">
        <h3>{title}</h3>
        <p className="no-data">אין נתונים להצגה</p>
      </div>
    )
  }

  const columns = Object.keys(rows[0])

  return (
    <div className="data-table-container">
      <h3>{title}</h3>
      <div className="data-table-scroll">
        <table className="data-table" role="grid">
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col} scope="col">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {columns.map(col => (
                  <td key={col}>{row[col] === null ? '—' : String(row[col])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="row-count">{rows.length} שורות</p>
    </div>
  )
}

export default DataTable

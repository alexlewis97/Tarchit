import React, { useState } from 'react'
import { DashboardConfig, KpiCube, DataRow } from './types'
import { filterRows } from './engine'
import { sampleConfig } from './sampleConfig'
import { sampleData } from './sampleData'
import KpiSectionComponent from './components/KpiSection'
import DataTable from './components/DataTable'
import ConfigEditor from './components/ConfigEditor'
import DataImporter from './components/DataImporter'

const App: React.FC = () => {
  const [config, setConfig] = useState<DashboardConfig>(sampleConfig)
  const [data, setData] = useState<DataRow[]>(sampleData)
  const [activeCube, setActiveCube] = useState<KpiCube | null>(null)
  const [showImporter, setShowImporter] = useState(false)

  const filteredRows = activeCube ? filterRows(data, activeCube.filters) : data

  return (
    <div className="app">
      <header className="app-header">
        <h1>לוח בקרה</h1>
        <div className="header-actions">
          <button onClick={() => setShowImporter(!showImporter)}>
            {showImporter ? 'סגור ייבוא' : 'ייבוא נתונים'}
          </button>
          <span className="data-count">{data.length} רשומות</span>
        </div>
      </header>

      {showImporter && (
        <DataImporter onImport={(rows) => { setData(rows); setShowImporter(false) }} />
      )}

      <div className="dashboard">
        {config.sections.map(section => (
          <KpiSectionComponent
            key={section.id}
            section={section}
            data={data}
            onCubeClick={(cube) => setActiveCube(activeCube?.id === cube.id ? null : cube)}
          />
        ))}
      </div>

      <ConfigEditor config={config} onApply={setConfig} />

      <DataTable
        rows={filteredRows}
        title={activeCube ? `סינון: ${activeCube.label}` : 'כל הנתונים'}
      />
    </div>
  )
}

export default App

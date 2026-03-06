import React from 'react'
import { SectionConfig, CubeConfig, MeasureValues } from '../types'
import KpiCubeCard from './KpiCubeCard'

interface Props {
  section: SectionConfig
  measures: MeasureValues
  onCubeClick: (cube: CubeConfig) => void
}

const KpiSectionComponent: React.FC<Props> = ({ section, measures, onCubeClick }) => {
  return (
    <div className="kpi-section" style={{ backgroundColor: section.bgColor || '#e8e8e8' }}>
      {section.title && <h2 className="kpi-section-title">{section.title}</h2>}
      {section.rows.map((row, ri) => (
        <div className="kpi-section-grid" key={ri}>
          {row.cubes.map(cube => (
            <KpiCubeCard
              key={cube.id}
              cube={cube}
              value={measures[cube.measure] ?? 0}
              onClick={onCubeClick}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export default KpiSectionComponent

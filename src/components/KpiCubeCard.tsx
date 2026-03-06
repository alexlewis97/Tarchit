import React from 'react'
import { CubeConfig } from '../types'

interface Props {
  cube: CubeConfig
  value: number
  onClick: (cube: CubeConfig) => void
}

const colorMap: Record<string, { bg: string; border: string }> = {
  gray: { bg: '#d4d4d4', border: '#b0b0b0' },
  blue: { bg: '#7ec8e3', border: '#4a9cc7' },
  green: { bg: '#7ed6a5', border: '#4ab87a' },
  orange: { bg: '#f0a868', border: '#d48840' },
  red: { bg: '#e87070', border: '#c04040' },
}

const KpiCubeCard: React.FC<Props> = ({ cube, value, onClick }) => {
  const colors = colorMap[cube.color || 'gray']

  return (
    <button
      className="kpi-cube"
      style={{ backgroundColor: colors.bg, borderColor: colors.border }}
      onClick={() => onClick(cube)}
      title={`Measure: ${cube.measure}`}
      aria-label={`${cube.label}: ${value}`}
    >
      <span className="kpi-cube-label">{cube.label}</span>
      {cube.hasInfoButton && <span className="kpi-cube-info" aria-hidden="true">ⓘ</span>}
      <span className="kpi-cube-count">{value}</span>
    </button>
  )
}

export default KpiCubeCard

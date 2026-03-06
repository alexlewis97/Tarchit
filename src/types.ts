/** A single KPI cube from the dashboard config */
export interface CubeConfig {
  id: string
  label: string
  /** The measure name from the BI model, e.g. "#Status_InProcess" */
  measure: string
  color?: 'gray' | 'blue' | 'green' | 'orange' | 'red'
  hasInfoButton?: boolean
}

/** A row of cubes within a section */
export interface CubeRow {
  cubes: CubeConfig[]
}

/** A section of the dashboard */
export interface SectionConfig {
  id: string
  title?: string
  bgColor?: string
  rows: CubeRow[]
}

/** A slicer (global filter) */
export interface SlicerConfig {
  id: string
  label: string
  field: string
  table: string
  type: 'column'
}

/** The full dashboard JSON config */
export interface DashboardConfig {
  slicers: SlicerConfig[]
  sections: SectionConfig[]
}

/** Measure values — measure name to number */
export type MeasureValues = Record<string, number>

/** A flat table row */
export type DataRow = Record<string, string | number | boolean | null>

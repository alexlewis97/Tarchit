import { DataRow, FilterCondition } from './types'

/** Check if a single row matches a single filter condition */
function matchesCondition(row: DataRow, cond: FilterCondition): boolean {
  const val = row[cond.field]

  switch (cond.operator) {
    case '=':
      return val === cond.value
    case '!=':
      return val !== cond.value
    case '>':
      return typeof val === 'number' && typeof cond.value === 'number' && val > cond.value
    case '<':
      return typeof val === 'number' && typeof cond.value === 'number' && val < cond.value
    case '>=':
      return typeof val === 'number' && typeof cond.value === 'number' && val >= cond.value
    case '<=':
      return typeof val === 'number' && typeof cond.value === 'number' && val <= cond.value
    case 'in':
      return Array.isArray(cond.value) && cond.value.includes(val as string | number)
    case 'not_in':
      return Array.isArray(cond.value) && !cond.value.includes(val as string | number)
    case 'contains':
      return typeof val === 'string' && typeof cond.value === 'string' && val.includes(cond.value)
    case 'is_null':
      return val === null || val === undefined || val === ''
    case 'is_not_null':
      return val !== null && val !== undefined && val !== ''
    default:
      return false
  }
}

/** Count rows matching ALL filter conditions (AND logic) */
export function countMatching(data: DataRow[], filters: FilterCondition[]): number {
  if (filters.length === 0) return data.length
  return data.filter(row => filters.every(f => matchesCondition(row, f))).length
}

/** Return the filtered rows matching ALL conditions */
export function filterRows(data: DataRow[], filters: FilterCondition[]): DataRow[] {
  if (filters.length === 0) return data
  return data.filter(row => filters.every(f => matchesCondition(row, f)))
}

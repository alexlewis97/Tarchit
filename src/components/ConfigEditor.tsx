import React, { useState } from 'react'
import { DashboardConfig } from '../types'

interface Props {
  config: DashboardConfig
  onApply: (config: DashboardConfig) => void
}

const ConfigEditor: React.FC<Props> = ({ config, onApply }) => {
  const [json, setJson] = useState(JSON.stringify(config, null, 2))
  const [error, setError] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  const handleApply = () => {
    try {
      const parsed = JSON.parse(json) as DashboardConfig
      if (!parsed.sections || !Array.isArray(parsed.sections)) {
        throw new Error('Config must have a "sections" array')
      }
      setError(null)
      onApply(parsed)
      setOpen(false)
    } catch (e: any) {
      setError(e.message)
    }
  }

  return (
    <div className="config-editor">
      <button className="config-toggle" onClick={() => setOpen(!open)}>
        {open ? 'סגור עורך JSON' : 'ערוך הגדרות JSON'}
      </button>
      {open && (
        <div className="config-panel">
          <textarea
            className="config-textarea"
            value={json}
            onChange={e => setJson(e.target.value)}
            rows={20}
            dir="ltr"
            spellCheck={false}
            aria-label="Dashboard JSON configuration"
          />
          {error && <p className="config-error">{error}</p>}
          <button className="config-apply" onClick={handleApply}>החל שינויים</button>
        </div>
      )}
    </div>
  )
}

export default ConfigEditor

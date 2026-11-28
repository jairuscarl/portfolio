import { useState } from 'react'
import { motion } from 'motion/react'
import { FaList, FaTableCells, FaTableCellsLarge } from 'react-icons/fa6'
import { spring } from '../motion'

export const views = [
  { id: 'normal', label: 'Normal view', icon: FaTableCellsLarge },
  { id: 'small', label: 'Small icons', icon: FaTableCells },
  { id: 'list', label: 'List view', icon: FaList },
]

const read = (key) => {
  try {
    const saved = localStorage.getItem(key)
    return views.some((v) => v.id === saved) ? saved : 'normal'
  } catch {
    return 'normal'
  }
}

// Remembers each page's layout choice between visits.
export function useView(id) {
  const key = `view:${id}`
  const [view, setView] = useState(() => read(key))
  const change = (next) => {
    setView(next)
    try { localStorage.setItem(key, next) } catch { /* private mode */ }
  }
  return [view, change]
}

// Icon-only segmented control that switches a card grid between normal, small and list layouts.
export default function ViewToggle({ id, value, onChange }) {
  return (
    <div className="view-toggle liquid" role="group" aria-label="Layout">
      {views.map(({ id: viewId, label, icon: Icon }) => {
        const active = value === viewId
        return (
          <button
            key={viewId}
            className={`view-btn ${active ? 'is-active' : ''}`}
            aria-pressed={active}
            aria-label={label}
            title={label}
            onClick={() => onChange(viewId)}
          >
            {active && <motion.span className="segment-pill" layoutId={`${id}-view-pill`} transition={spring.bouncy} />}
            <Icon aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}

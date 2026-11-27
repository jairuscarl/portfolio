import { motion } from 'motion/react'
import { spring } from '../motion'
import Reveal from './Reveal'

// iOS-style segmented filter with a count on each tab. The active pill springs between tabs.
// `items` is a list of { id, label }; `countFor(id)` returns how many items that tab shows.
export default function Segmented({ id, label, items, value, onChange, countFor }) {
  return (
    <Reveal className="segmented liquid" role="group" aria-label={label}>
      {items.map((item) => {
        const active = value === item.id
        return (
          <button key={item.id} className={`segment ${active ? 'is-active' : ''}`} aria-pressed={active} onClick={() => onChange(item.id)}>
            {active && <motion.span className="segment-pill" layoutId={`${id}-pill`} transition={spring.bouncy} />}
            <span>{item.label}</span>
            <span className="segment-count">{countFor(item.id)}</span>
          </button>
        )
      })}
    </Reveal>
  )
}

import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router'
import { highlights, profile } from '../data'
import { useMediaQuery, useTilt } from '../hooks'
import { focusIn, spring, stagger } from '../motion'
import CountUp from '../components/CountUp'
import { nextTrailMode, useTrailMode } from '../trail'

export default function Home() {
  const hero = useRef(null)
  const tilt = useTilt(8)
  // Hover flips the portrait on PC; on touch screens there's no hover, so a tap flips it instead.
  const canHover = useMediaQuery('(hover: hover)')
  const [flipped, setFlipped] = useState(false)

  // Easter egg: clicking the role pill cycles the cursor trail (scribble → binary → off) and
  // flashes a tiny console-style note so you know it worked.
  const trailMode = useTrailMode()
  const [showTrailNote, setShowTrailNote] = useState(false)
  const noteTimer = useRef(0)
  const onRoleClick = () => {
    nextTrailMode()
    setShowTrailNote(true)
    clearTimeout(noteTimer.current)
    noteTimer.current = setTimeout(() => setShowTrailNote(false), 1600)
  }

  // apple.com-style scroll choreography: the headline recedes and the portrait drifts as you scroll away.
  // Desktop only: on tablets and phones the hero stacks into one tall column (same 900px breakpoint as
  // pages.css), so the text would fade out while you're still reading it.
  const scrollFx = !useMediaQuery('(max-width: 900px)')
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const nameScale = useTransform(scrollYProgress, [0, 1], [1, 0.86])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])

  return (
    <section className="hero shell" ref={hero}>
      <div className="hero-grid">
        <motion.div
          className="hero-content"
          variants={stagger(0.09, 0.15)}
          initial="hidden"
          animate="shown"
          style={{ opacity: scrollFx ? contentOpacity : 1 }}
        >
          <motion.div className="kicker-row" variants={focusIn}>
            <button className="kicker liquid is-thin" onClick={onRoleClick}>
              <span className="kicker-dot" aria-hidden="true" />
              {profile.role}
            </button>
            <AnimatePresence>
              {showTrailNote && (
                <motion.span
                  key="trail-note"
                  className="trail-note mono"
                  role="status"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={spring.snappy}
                >
                  {'// trail: '}{trailMode}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
          <motion.h1 className="hero-name" variants={focusIn} style={{ scale: scrollFx ? nameScale : 1 }}>
            <span className="accent-text">{profile.brand}</span>
          </motion.h1>
          <motion.p className="hero-realname" variants={focusIn}>
            {profile.name}
            <span className="hero-brandnote">{profile.brandNote}</span>
          </motion.p>
          <motion.p className="hero-role" variants={focusIn}>{profile.tagline}</motion.p>
          <motion.p className="hero-desc" variants={focusIn}>{profile.intro}</motion.p>
          <motion.div className="hero-cta" variants={focusIn}>
            <Link className="btn btn-primary" to="/projects">View my projects</Link>
            <Link className="btn liquid" to="/about">About me</Link>
          </motion.div>
          <motion.dl className="hero-stats glass is-thin" variants={focusIn}>
            {highlights.map(({ value, label }) => (
              <div className="hero-stat" key={label}>
                <dt>{label}</dt>
                <dd><CountUp value={value} /></dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div className="hero-visual" style={scrollFx ? { y: portraitY, scale: portraitScale } : { y: 0, scale: 1 }}>
          <motion.div
            className="portrait-frame liquid"
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ ...spring.bouncy, delay: 0.35 }}
            {...tilt}
          >
            <button
              className={`flip ${flipped ? 'is-flipped' : ''}`}
              onClick={() => !canHover && setFlipped((f) => !f)}
              aria-pressed={flipped}
              aria-label={`${profile.name}. Flip to see the ${profile.brand} logo`}
            >
              <span className="flip-inner">
                <img className="flip-face" src={profile.photo} alt="" decoding="async" />
                <img className="flip-face flip-back" src={profile.logo} alt="" decoding="async" loading="lazy" />
              </span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

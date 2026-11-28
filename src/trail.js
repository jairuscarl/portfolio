import { useSyncExternalStore } from 'react'

// Cursor trail style, shared by the trail canvas and the hidden toggle on Home
// (click the "Full Stack Developer" pill to cycle: off → scribble → binary → off).
export const trailModes = ['scribble', 'binary', 'off']

let mode = 'off' // no trail until the hidden toggle on Home is clicked
const listeners = new Set()

export const getTrailMode = () => mode

export const subscribeTrail = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function nextTrailMode() {
  mode = trailModes[(trailModes.indexOf(mode) + 1) % trailModes.length]
  listeners.forEach((listener) => listener())
  return mode
}

export const useTrailMode = () => useSyncExternalStore(subscribeTrail, getTrailMode)

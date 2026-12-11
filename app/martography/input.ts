import { useCallback, useEffect, useRef } from 'react'

interface WheelLike {
  deltaX: number
  deltaY: number
  deltaMode: number
}

/** Dominant-axis wheel delta in px, normalised across line / page delta modes (Firefox). */
export function wheelDelta(e: WheelLike) {
  const k = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1
  const x = e.deltaX * k
  const y = e.deltaY * k
  return Math.abs(x) > Math.abs(y) ? x : y
}

/**
 * Turns a wheel / trackpad gesture into exactly one step. Trackpads keep
 * firing events for a second after the fingers lift (inertia), so after a
 * step further events are ignored until the stream pauses.
 */
export function useWheelStep(onStep: (dir: 1 | -1) => void) {
  const state = useRef<{ acc: number; locked: boolean; t: ReturnType<typeof setTimeout> | null }>({
    acc: 0,
    locked: false,
    t: null,
  })
  const cb = useRef(onStep)
  cb.current = onStep

  useEffect(
    () => () => {
      if (state.current.t) clearTimeout(state.current.t)
    },
    []
  )

  return useCallback((e: WheelLike) => {
    const s = state.current
    if (s.t) clearTimeout(s.t)
    s.t = setTimeout(() => {
      s.locked = false
      s.acc = 0
      s.t = null
    }, 160)
    if (s.locked) return
    s.acc += wheelDelta(e)
    if (Math.abs(s.acc) >= 60) {
      cb.current(s.acc > 0 ? 1 : -1)
      s.acc = 0
      s.locked = true
    }
  }, [])
}

'use client'

import { type CSSProperties, useEffect, useState } from 'react'

const STAMP_IN = 'tl-stamp 0.32s cubic-bezier(0.3, 1.6, 0.6, 1) forwards'
const PRINT_IN = 'tl-print 0.8s steps(16) forwards'

/** Style for a `tl-stamp` that lands `at` seconds after `on` turns true. */
export const stampStyle = (on: boolean, at: number, rot: string): CSSProperties =>
  ({ '--rot': rot, ...(on ? { animation: `${STAMP_IN} ${at}s` } : {}) }) as CSSProperties

/**
 * Types a `tl-line` element in left to right, `at` seconds after `on` turns true. The class holds the
 * hidden start, so reduced-motion users (whose CSS drops the clip) still see the text.
 */
export const printStyle = (on: boolean, at: number): CSSProperties => (on ? { animation: `${PRINT_IN} ${at}s` } : {})

/** True once `on`, but drops to false for a frame whenever `key` changes, so CSS transitions replay. */
export function useReplay(on: boolean, key: string) {
  const [live, setLive] = useState(false)
  useEffect(() => {
    if (!on) return
    setLive(false)
    let inner = 0
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setLive(true))
    })
    return () => {
      cancelAnimationFrame(outer)
      cancelAnimationFrame(inner)
    }
  }, [on, key])
  return live
}

/**
 * Steps 0..max, one every `ms` once `on`; restarts when `key` changes. A count that belongs to the
 * previous key reads as 0, so a new view never flashes its ending. Reduced motion jumps to max.
 */
export function useStepper(on: boolean, max: number, ms: number, key: string) {
  const [state, setState] = useState({ key, n: 0 })
  useEffect(() => {
    if (!on) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setState({ key, n: max })
      return
    }
    setState({ key, n: 0 })
    let n = 0
    const id = window.setInterval(() => {
      n += 1
      setState({ key, n })
      if (n >= max) window.clearInterval(id)
    }, ms)
    return () => window.clearInterval(id)
  }, [on, max, ms, key])
  return state.key === key ? state.n : 0
}

/** Highlighter swipe for a `tl-mark` span, `at` seconds after `on` turns true. */
export const hlStyle = (on: boolean, at: number): CSSProperties =>
  on ? { animation: `tl-hl 0.55s ${at}s ease-out forwards` } : {}

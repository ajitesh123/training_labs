'use client'

import { type CSSProperties, useEffect, useState } from 'react'

const STAMP_IN = 'tl-stamp 0.32s cubic-bezier(0.3, 1.6, 0.6, 1) forwards'

/** Style for a `tl-stamp` that lands `at` seconds after `on` turns true. */
export const stampStyle = (on: boolean, at: number, rot: string): CSSProperties =>
  ({ '--rot': rot, ...(on ? { animation: `${STAMP_IN} ${at}s` } : {}) }) as CSSProperties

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

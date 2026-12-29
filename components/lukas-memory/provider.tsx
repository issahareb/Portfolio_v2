'use client'
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLanguage } from '../language-context'
import { useNearViewport } from '../use-near-viewport'
import { createDemoBrain } from '@/lib/public-brain'
import { brainGraph } from './regions'
import type { Gehirn, Raum } from './modell'

type BrainData = { graph: Gehirn | null; room: Raum | null; status: 'loading' | 'ready' | 'unavailable' }
const BrainContext = createContext<BrainData>({ graph: null, room: null, status: 'loading' })
export function BrainDataProvider({ children }: { children: ReactNode }) {
  const { lang } = useLanguage()
  const { ref, near } = useNearViewport<HTMLDivElement>('400px')
  const graph = useMemo(() => near ? brainGraph(createDemoBrain(), lang) : null, [near, lang])
  // A new language or a new graph invalidates the previous layout immediately.
  const [layout, setLayout] = useState<BrainData | null>(null)
  useEffect(() => {
    if (!graph) return
    const worker = new Worker(new URL('./layout.worker.ts', import.meta.url), { type: 'module' })
    let active = true
    const finish = (room: Raum | null) => {
      if (!active) return
      active = false
      setLayout({ graph, room, status: room ? 'ready' : 'unavailable' })
      worker.terminate()
    }
    worker.onmessage = event => finish(event.data.room ?? null)
    worker.onerror = () => finish(null)
    worker.postMessage(graph)
    return () => { active = false; worker.terminate() }
  }, [graph])
  const data: BrainData = layout?.graph === graph ? layout : { graph, room: null, status: 'loading' }
  return <BrainContext.Provider value={data}><div ref={ref}>{children}</div></BrainContext.Provider>
}
export const useBrainData = () => useContext(BrainContext)

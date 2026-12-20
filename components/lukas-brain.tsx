'use client'
import { DashboardBrainCanvas } from './lukas-memory/canvas'
import type { BrainProgress } from '@/lib/lukas-motion'
import type { Szene } from './lukas-memory/szene'
/** Scroll and exploration share the demo graph and dashboard renderer. */
export function LukasBrain({ progress, onReady }: { progress: BrainProgress; onReady?: (scene: Szene | null) => void }) {
  return <DashboardBrainCanvas progress={progress} onReady={onReady} />
}

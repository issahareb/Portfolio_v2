'use client'

// Everything that draws Liquid Glass, in one chunk that loads after the page is up
// (see ./index.tsx). Keep these imports out of the entry bundle.
import { GlassLayer, type GlassOptics } from '@/components/liquid-glass/glass-layer'

// Popup glass, as GlassCard (bilalgursen/liquid-glass, MIT) sets it up: a rim that pulls the
// backdrop towards the centre and a frosted, saturated face, tinted with the site's
// near-black chrome so menu text stays readable over the dusk field and the videos.
const POPUP: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#000000',
  borderAlpha: 0,
  borderWidth: 0.95,
  outlineColor: '#000000',
  outlineAlpha: 0,
  outlineWidth: 0.1,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
  dark: { tintColor: '#101115', tint: 0.72, borderColor: '#ffffff', borderAlpha: 0.28, outlineColor: '#000000', outlineAlpha: 0.2 },
}

export type GlassKind = 'button' | 'popup'

/** The glass layer for a host of the given kind. It must be the host's first child. */
export function KindLayer({ kind, live = false }: { kind: GlassKind; live?: boolean }) {
  if (kind === 'popup') return <GlassLayer material="clear" tint={0.72} blur={6} swell={false} optics={POPUP} />
  return <GlassLayer material="clear" tint={0.45} live={live} pull />
}

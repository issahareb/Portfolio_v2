export type PublicBrain = {
  version: 1;
  nodes: { id: number; type: string; weight: number }[];
  edges: { source: number; target: number; weight: number }[];
}

/** Synthetic clusters for the six dashboard regions. Even the links and
 * weights are generated here, independently of any stored memories. */
export function createDemoBrain(): PublicBrain {
  const regions = [
    ['thema', 'erinnerung', 14],
    ['subjekt', 'aussage', 12],
    ['episodenart', 'episode', 11],
    ['ziel', 'strategie', 9],
    ['agent', 'mitarbeiter', 8],
    ['gefuehl', 'gefuehl', 7],
  ] as const
  const nodes: PublicBrain['nodes'] = [{ id: 0, type: 'identitaet', weight: 1 }]
  const edges: PublicBrain['edges'] = []
  let previous: number[] = []
  for (const [hubType, entryType, count] of regions) {
    const hubs: number[] = []
    for (let group = 0; group < count; group++) {
      const hub = nodes.length
      nodes.push({ id: hub, type: hubType, weight: group === 0 ? 1 : 0.75 })
      edges.push({ source: group === 0 ? 0 : hubs[0], target: hub, weight: 0.9 })
      if (previous.length && group % 2 === 0) {
        edges.push({ source: previous[group % previous.length], target: hub, weight: 0.5 })
      }
      hubs.push(hub)
      const size = 6 + (group * 5 + count) % 7
      for (let entry = 0; entry < size; entry++) {
        const id = nodes.length
        const weight = (20 + (id * 17) % 70) / 100
        nodes.push({ id, type: entryType, weight })
        edges.push({ source: hub, target: id, weight })
        if (entry > 0) edges.push({ source: id - 1, target: id, weight: 0.35 })
      }
    }
    previous = hubs
  }
  return { version: 1, nodes, edges }
}

const TYPES = new Set(['identitaet', 'gefuehl', 'ziel', 'erinnerung', 'kategorie', 'thema', 'agent', 'subjekt', 'aussage', 'episode', 'episodenart', 'strategie', 'mitarbeiter', 'tagebuch', 'meldung'])
/** Rebuild the response from permitted fields; never forward arbitrary API keys. */
export function parsePublicBrain(value: unknown): PublicBrain {
  const input = value as PublicBrain
  if (input?.version !== 1 || !Array.isArray(input.nodes) || !Array.isArray(input.edges) || input.nodes.length > 15000 || input.edges.length > 100000) throw new Error('Invalid brain topology')
  const ids = new Set<number>()
  const nodes = input.nodes.map(node => {
    if (!Number.isSafeInteger(node.id) || node.id < 0 || ids.has(node.id) || !TYPES.has(node.type) || !Number.isFinite(node.weight) || node.weight < 0 || node.weight > 1) throw new Error('Invalid brain node')
    ids.add(node.id)
    return { id: node.id, type: node.type, weight: node.weight }
  })
  const edges = input.edges.map(edge => {
    if (!ids.has(edge.source) || !ids.has(edge.target) || edge.source === edge.target || !Number.isFinite(edge.weight) || edge.weight < 0 || edge.weight > 1) throw new Error('Invalid brain connection')
    return { source: edge.source, target: edge.target, weight: edge.weight }
  })
  return { version: 1, nodes, edges }
}

import type { Project } from '@/data/portfolioData'

export const nodeWidth = 154
export const nodeHeight = 55

export function architectureLayout({ nodes, edges }: Project['architecture']) {
  const pending = new Map(nodes.map(node => [node.id, edges.filter(edge => edge.to === node.id).length]))
  const layers = new Map<string, number>()
  const queue = nodes.filter(node => !pending.get(node.id)).map(node => node.id)
  for (const id of queue) {
    const layer = layers.get(id) ?? 0
    for (const edge of edges.filter(edge => edge.from === id)) {
      const count = (pending.get(edge.to) ?? 1) - 1
      pending.set(edge.to, count)
      layers.set(edge.to, Math.max(layers.get(edge.to) ?? 0, layer + 1))
      if (count === 0) queue.push(edge.to)
    }
  }
  // Keep cyclic components representable while leaving acyclic layers deterministic.
  const ordered = nodes.map(node => ({ ...node, layer: layers.get(node.id) ?? 0 }))
  const columns = Math.max(1, ...ordered.map(node => node.layer + 1))
  const byColumn = Array.from({ length: columns }, (_, i) => ordered.filter(node => node.layer === i))
  const rows = Math.max(1, ...byColumn.map(column => column.length))
  const height = Math.max(120, rows * 86 + 20)
  const placed = byColumn.flatMap((column, i) => column.map((node, j) => ({
    ...node, x: 20 + i * 206, y: (height - nodeHeight - (column.length - 1) * 86) / 2 + j * 86,
  })))
  const positions = new Map(placed.map(node => [node.id, node]))
  const connections = edges.flatMap(edge => {
    const from = positions.get(edge.from)
    const to = positions.get(edge.to)
    if (!from || !to) return []
    const x1 = from.x + nodeWidth
    const y1 = from.y + nodeHeight / 2
    const x2 = to.x - 5
    const y2 = to.y + nodeHeight / 2
    const mid = (x1 + x2) / 2
    const forward = x2 > x1
    return [{ ...edge, d: forward
      ? `M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}`
      : `M${x1},${y1} C${x1 + 15},${y1} ${x1 + 15},${Math.min(y1, y2) - 40} ${mid},${Math.min(y1, y2) - 40} S${x2 - 15},${y2} ${x2},${y2}`,
      labelX: mid, labelY: (y1 + y2) / 2 - 8 }]
  })
  return { nodes: placed, edges: connections, width: 40 + nodeWidth + (columns - 1) * 206, height }
}

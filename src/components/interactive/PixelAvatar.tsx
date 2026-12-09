const pixels = [
  '000011110000', '000122221000', '001222222100', '001222222100',
  '001233332100', '001232232100', '001233332100', '000133310000',
  '000012100000', '001122221100', '012222222210', '112222222211',
]
const colors = ['#ede9fe', '#5b21b6', '#8b5cf6', '#ffffff']

export function PixelAvatar({ size = 32 }: { size?: number }) {
  return <svg className="pixel-avatar" width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
    {pixels.flatMap((row, y) => [...row].map((pixel, x) =>
      <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors[Number(pixel)]} />))}
  </svg>
}

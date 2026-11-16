export function signedRingArea(ring: number[][]): number {
  return (
    ring
      .slice(1)
      .reduce(
        (sum, point, index) =>
          sum + ring[index][0] * point[1] - point[0] * ring[index][1],
        0,
      ) / 2
  )
}

export function orientRings(
  rings: number[][][],
  clockwiseOuter: boolean,
): number[][][] {
  return rings.map((ring, index) => {
    const clockwise = index === 0 ? clockwiseOuter : !clockwiseOuter
    return signedRingArea(ring) > 0 === clockwise ? [...ring].reverse() : ring
  })
}

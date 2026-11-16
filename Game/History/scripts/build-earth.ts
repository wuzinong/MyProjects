import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { feature } from 'topojson-client'
import type { GeometryObject, Topology } from 'topojson-specification'

const require = createRequire(import.meta.url)
const topology: Topology<{ land: GeometryObject }> = JSON.parse(
  await readFile(require.resolve('world-atlas/land-110m.json'), 'utf8'),
)
const land = feature(topology, topology.objects.land)
const features = land.type === 'FeatureCollection' ? land.features : [land]
const paths = features.flatMap(({ geometry }) => {
  if (geometry.type !== 'Polygon' && geometry.type !== 'MultiPolygon')
    throw new Error('Unexpected land geometry')
  const polygons =
    geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates
  return polygons.map((polygon) =>
    polygon
      .map(
        (ring) =>
          ring
            .map(
              ([longitude, latitude], index) =>
                `${index ? 'L' : 'M'}${(((longitude + 180) * 2048) / 360).toFixed(2)},${(((90 - latitude) * 1024) / 180).toFixed(2)}`,
            )
            .join(' ') + 'Z',
      )
      .join(' '),
  )
})
const grid =
  Array.from(
    { length: 25 },
    (_, i) => `<path d="M${(i * 2048) / 24} 0V1024"/>`,
  ).join('') +
  Array.from(
    { length: 13 },
    (_, i) => `<path d="M0 ${(i * 1024) / 12}H2048"/>`,
  ).join('')
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="1024" viewBox="0 0 2048 1024"><rect width="2048" height="1024" fill="#28505a"/><g fill="#617b73" fill-rule="evenodd">${paths.map((d) => `<path d="${d}"/>`).join('')}</g><g fill="none" stroke="#a9bcc2" stroke-opacity=".18" stroke-width="1">${grid}</g></svg>`
await mkdir(join('public', 'assets', 'earth'), { recursive: true })
await writeFile(join('public', 'assets', 'earth', 'earth.svg'), svg)
await writeFile(
  join('public', 'assets', 'earth', 'license.json'),
  JSON.stringify(
    {
      title: 'Natural Earth land, 1:110 million, distributed by world-atlas',
      source: 'https://www.naturalearthdata.com/',
      terms: 'https://www.naturalearthdata.com/about/terms-of-use/',
      license: 'Public domain',
      processing:
        'Land outlines rendered to an original equirectangular atlas texture; no country borders or historical coastline reconstruction.',
    },
    null,
    2,
  ) + '\n',
)
console.log('Generated local public-domain land texture.')

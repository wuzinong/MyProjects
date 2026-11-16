import { useState } from 'react'
import '../../src/index.css'
import { createRoot } from 'react-dom/client'
import { PerspectiveCamera } from 'three'
import Globe from '../../src/features/globe/Globe'
import { coordinatesToPoint } from '../../src/features/globe/geometry'
import { civilizations, makeRegions, snapshots } from '../../scripts/catalog'

const base = makeRegions(snapshots[0])
const camera = new PerspectiveCamera(39, 800 / 600, 0.1, 100)
camera.position.set(2.1, 1.4, 2.8)
camera.lookAt(0, 0, 0)
camera.updateMatrixWorld()
const target = coordinatesToPoint(45, 32, 1.008).project(camera)
function Fixture() {
  const [selected, setSelected] = useState<string[]>([])
  const [overlap, setOverlap] = useState(false)
  const regions = overlap
    ? {
        ...base,
        features: [
          ...base.features,
          {
            ...base.features[0],
            properties: {
              ...base.features[0].properties,
              civilizationId: 'overlap',
            },
          },
        ],
      }
    : base
  return (
    <>
      <style>{'.globe-host{width:100%;height:100%}'}</style>
      <div style={{ width: 800, height: 600 }}>
        <Globe
          regions={regions}
          civilizations={civilizations}
          locale="en"
          onSelect={setSelected}
        />
      </div>
      <output
        data-testid="selection"
        data-target-x={(target.x + 1) * 400}
        data-target-y={(1 - target.y) * 300}
      >
        {selected.join(',')}
      </output>
      <button onClick={() => setOverlap(true)}>Overlap fixture</button>
    </>
  )
}
createRoot(document.getElementById('root')!).render(<Fixture />)

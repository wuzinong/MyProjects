import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { Line, OrbitControls, useTexture } from '@react-three/drei'
import { SRGBColorSpace } from 'three'
import type { Texture } from 'three'
import type { Civilization, Locale, Regions } from '../../domain/types'
import {
  outlinePoints,
  polygonParts,
  regionGeometry,
  visibleRegionIds,
} from './geometry'
import FeatureBoundary from '../../components/FeatureBoundary'
import { useReducedMotion } from './useReducedMotion'

interface Props {
  regions?: Regions
  civilizations: Civilization[]
  selected?: string
  locale: Locale
  onSelect: (ids: string[]) => void
}

function configureTexture(texture: Texture) {
  texture.colorSpace = SRGBColorSpace
  texture.needsUpdate = true
}
function Surface() {
  const texture = useTexture(
    `${import.meta.env.BASE_URL}assets/earth/earth.svg`,
    configureTexture,
  )
  return (
    <mesh userData={{ earth: true }} rotation={[0, -Math.PI / 2, 0]}>
      <sphereGeometry args={[1, 96, 64]} />
      <meshStandardMaterial map={texture} roughness={1} metalness={0} />
    </mesh>
  )
}

function Region({
  coordinates,
  id,
  color,
  selected,
  hovered,
}: {
  coordinates: number[][][]
  id: string
  color: string
  selected: boolean
  hovered: boolean
}) {
  const geometry = useMemo(() => regionGeometry(coordinates), [coordinates])
  const outlines = useMemo(() => coordinates.map(outlinePoints), [coordinates])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <group>
      <mesh userData={{ civilizationId: id }}>
        <primitive object={geometry} attach="geometry" />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={selected ? 0.95 : hovered ? 0.84 : 0.66}
          depthWrite={false}
        />
      </mesh>
      {outlines.map((points, index) => (
        <Line
          key={index}
          points={points}
          color={selected || hovered ? '#fff2cf' : color}
          lineWidth={selected ? 2 : hovered ? 1.5 : 1}
          raycast={() => null}
        />
      ))}
    </group>
  )
}

function Scene({ regions, civilizations, selected, onSelect }: Props) {
  const { camera, gl } = useThree()
  const reducedMotion = useReducedMotion()
  const [hovered, setHovered] = useState<{ snapshotId?: string; id?: string }>()
  const snapshotId = regions?.features[0]?.properties.snapshotId
  useEffect(() => {
    const handleLoss = (event: Event) => {
      event.preventDefault()
      gl.domElement.dispatchEvent(
        new CustomEvent('history-context-lost', { bubbles: true }),
      )
    }
    gl.domElement.addEventListener('webglcontextlost', handleLoss)
    return () =>
      gl.domElement.removeEventListener('webglcontextlost', handleLoss)
  }, [gl])
  const select = (event: ThreeEvent<MouseEvent>) => {
    if (event.delta > 6) return
    event.stopPropagation()
    const ids = visibleRegionIds(event.intersections, camera.position)
    if (ids.length) onSelect(ids)
  }
  const hover = (event: ThreeEvent<PointerEvent>) => {
    const id = event.buttons
      ? undefined
      : visibleRegionIds(event.intersections, camera.position)[0]
    setHovered((previous) =>
      previous?.id === id && previous?.snapshotId === snapshotId
        ? previous
        : { snapshotId, id },
    )
    if (event.nativeEvent.target instanceof HTMLCanvasElement)
      event.nativeEvent.target.dataset.regionHover = id ? 'true' : 'false'
  }
  const leave = (event: ThreeEvent<PointerEvent>) => {
    setHovered(undefined)
    if (event.nativeEvent.target instanceof HTMLCanvasElement)
      delete event.nativeEvent.target.dataset.regionHover
  }
  return (
    <>
      <ambientLight intensity={1.9} />
      <directionalLight position={[-3, 5, 5]} intensity={2.4} />
      <group onClick={select} onPointerMove={hover} onPointerOut={leave}>
        <Surface />
        {regions?.features.flatMap((feature, index) =>
          polygonParts(feature.geometry).map((coordinates, part) => (
            <Region
              key={`${feature.properties.snapshotId}-${index}-${part}`}
              coordinates={coordinates}
              id={feature.properties.civilizationId}
              color={
                civilizations.find(
                  (item) => item.id === feature.properties.civilizationId,
                )?.color ?? '#d7b779'
              }
              selected={selected === feature.properties.civilizationId}
              hovered={
                hovered?.snapshotId === snapshotId &&
                hovered?.id === feature.properties.civilizationId
              }
            />
          )),
        )}
      </group>
      <OrbitControls
        enablePan={false}
        minDistance={1.5}
        maxDistance={4.5}
        enableDamping={!reducedMotion}
        dampingFactor={0.08}
        rotateSpeed={0.6}
      />
    </>
  )
}

export default function Globe(props: Props) {
  const { locale } = props
  const host = useRef<HTMLDivElement>(null)
  const [contextLost, setContextLost] = useState(false)
  useEffect(() => {
    const element = host.current
    const handleLoss = () => setContextLost(true)
    element?.addEventListener('history-context-lost', handleLoss)
    return () =>
      element?.removeEventListener('history-context-lost', handleLoss)
  }, [])
  const fallback = (
    <div className="globe-error" role="status">
      <span className="eyebrow">3D</span>
      <h2>{locale === 'zh' ? '地球暂时不可用' : 'The globe is unavailable'}</h2>
      <p>
        {locale === 'zh'
          ? '请使用时间轴、文明列表和事件面板继续探索。可刷新页面重试 3D。'
          : 'Continue with the timeline, civilization list, and events. Reload the page to retry 3D.'}
      </p>
      <button onClick={() => window.location.reload()}>
        {locale === 'zh' ? '刷新重试' : 'Reload to retry'}
      </button>
    </div>
  )
  return (
    <div ref={host} className="globe-host">
      {contextLost ? (
        fallback
      ) : (
        <FeatureBoundary name="History globe" fallback={fallback}>
          <Suspense
            fallback={
              <div className="globe-loading" role="status">
                {locale === 'zh' ? '正在绘制地球…' : 'Drawing the globe…'}
              </div>
            }
          >
            <Canvas
              frameloop="demand"
              dpr={[1, 1.5]}
              camera={{ position: [2.1, 1.4, 2.8], fov: 39 }}
              fallback={fallback}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'low-power',
              }}
            >
              <Scene {...props} />
            </Canvas>
          </Suspense>
        </FeatureBoundary>
      )}
    </div>
  )
}

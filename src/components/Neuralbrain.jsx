
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// --------------------------------------------------
// NEURONAL POINT GENERATION
// --------------------------------------------------

function sampleShape(shape, count, depth, output) {
  const contour = shape.getPoints(140);
  const triangles = THREE.ShapeUtils.triangulateShape(contour, []);

  const areas = [];
  let totalArea = 0;

  for (const triangle of triangles) {
    const a = contour[triangle[0]];
    const b = contour[triangle[1]];
    const c = contour[triangle[2]];

    const area = Math.abs(
      (b.x - a.x) * (c.y - a.y) -
      (c.x - a.x) * (b.y - a.y)
    ) / 2;

    totalArea += area;
    areas.push(totalArea);
  }

  function chooseTriangle() {
    const target = Math.random() * totalArea;

    let low = 0;
    let high = areas.length - 1;

    while (low < high) {
      const mid = Math.floor((low + high) / 2);

      if (areas[mid] < target) low = mid + 1;
      else high = mid;
    }

    return triangles[low];
  }

  for (let i = 0; i < count; i++) {
    const triangle = chooseTriangle();

    const a = contour[triangle[0]];
    const b = contour[triangle[1]];
    const c = contour[triangle[2]];

    let u = Math.random();
    let v = Math.random();

    if (u + v > 1) {
      u = 1 - u;
      v = 1 - v;
    }

    const x = a.x + u * (b.x - a.x) + v * (c.x - a.x);
    const y = a.y + u * (b.y - a.y) + v * (c.y - a.y);

    const localDepth =
      depth *
      (0.82 + 0.18 * Math.sin(x * 3.2 + y * 2.1));

    const z = (Math.random() * 2 - 1) * localDepth;

    output.push(x, y, z);
  }
}

// --------------------------------------------------
// BRAIN SIDE PROFILE
// --------------------------------------------------

function createBrainShape() {
  const shape = new THREE.Shape();

  shape.moveTo(-0.91, -0.19);

  shape.bezierCurveTo(
    -1.12, -0.02,
    -1.13, 0.30,
    -0.96, 0.48
  );

  shape.bezierCurveTo(
    -0.88, 0.64,
    -0.68, 0.72,
    -0.48, 0.70
  );

  shape.bezierCurveTo(
    -0.27, 0.86,
    0.02, 0.84,
    0.19, 0.77
  );

  shape.bezierCurveTo(
    0.48, 0.78,
    0.76, 0.62,
    0.85, 0.43
  );

  shape.bezierCurveTo(
    1.08, 0.29,
    1.12, 0.02,
    0.99, -0.19
  );

  shape.bezierCurveTo(
    0.91, -0.33,
    0.72, -0.39,
    0.52, -0.36
  );

  shape.bezierCurveTo(
    0.38, -0.53,
    0.09, -0.53,
    -0.12, -0.43
  );

  shape.bezierCurveTo(
    -0.35, -0.53,
    -0.65, -0.43,
    -0.76, -0.34
  );

  shape.bezierCurveTo(
    -0.86, -0.31,
    -0.93, -0.26,
    -0.91, -0.19
  );

  return shape;
}

// --------------------------------------------------
// CEREBELLUM PROFILE
// --------------------------------------------------

function createCerebellumShape() {
  const shape = new THREE.Shape();

  shape.moveTo(-0.91, -0.33);

  shape.bezierCurveTo(
    -0.84, -0.26,
    -0.69, -0.28,
    -0.57, -0.34
  );

  shape.bezierCurveTo(
    -0.43, -0.34,
    -0.36, -0.46,
    -0.43, -0.55
  );

  shape.bezierCurveTo(
    -0.50, -0.67,
    -0.76, -0.68,
    -0.88, -0.57
  );

  shape.bezierCurveTo(
    -0.98, -0.50,
    -0.99, -0.39,
    -0.91, -0.33
  );

  return shape;
}

// --------------------------------------------------
// OUTER EDGE NEURONS
// --------------------------------------------------

function sampleEdgeNeurons(shape, count, depth, output) {
  const contour = shape.getPoints(220);

  for (let i = 0; i < count; i++) {
    const index = Math.floor(Math.random() * contour.length);

    const current = contour[index];

    const previous = contour[
      (index - 1 + contour.length) % contour.length
    ];

    const next = contour[(index + 1) % contour.length];

    const tangentX = next.x - previous.x;
    const tangentY = next.y - previous.y;

    const length = Math.sqrt(
      tangentX * tangentX + tangentY * tangentY
    ) || 1;

    const normalX = -tangentY / length;
    const normalY = tangentX / length;

    const inward = THREE.MathUtils.randFloat(-0.035, 0.045);

    const x =
      current.x +
      normalX * inward +
      THREE.MathUtils.randFloat(-0.012, 0.012);

    const y =
      current.y +
      normalY * inward +
      THREE.MathUtils.randFloat(-0.012, 0.012);

    const localDepth =
      depth * (0.82 + 0.18 * Math.sin(x * 3.2 + y * 2.1));

    const z = THREE.MathUtils.randFloat(
      -localDepth,
      localDepth
    );

    output.push(x, y, z);
  }
}

// --------------------------------------------------
// GEOMETRY HELPER
// --------------------------------------------------

function createPointGeometry(positions) {
  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  return geometry;
}

// --------------------------------------------------
// NEURONAL NETWORK AND CONNECTIONS
// --------------------------------------------------

function buildNeuralBrain() {
  const points = [];

  const brainShape = createBrainShape();
  const cerebellumShape = createCerebellumShape();

  // Original internal neuron distribution.
  sampleShape(
    brainShape,
    3900,
    0.255,
    points
  );

  sampleShape(
    cerebellumShape,
    650,
    0.185,
    points
  );

  // Original brainstem neuronal points.
  for (let i = 0; i < 230; i++) {
    const t = Math.random();

    const angle = Math.random() * Math.PI * 2;
    const radius = 0.075 * (1 - t * 0.48);

    points.push(
      -0.43 + Math.cos(angle) * radius,
      -0.53 - t * 0.40,
      Math.sin(angle) * radius
    );
  }

  const totalPoints = points.length / 3;

  // ------------------------------------------------
  // OUTER EDGE NEURONS
  // Purple neurons retained, without a glow layer.
  // ------------------------------------------------

  const edgePositions = [];

  sampleEdgeNeurons(
    brainShape,
    1050,
    0.255,
    edgePositions
  );

  sampleEdgeNeurons(
    cerebellumShape,
    230,
    0.185,
    edgePositions
  );

  const edgeGeometry = createPointGeometry(edgePositions);

  // ------------------------------------------------
  // MAIN NEURON GEOMETRY
  // ------------------------------------------------

  const pointGeometry = createPointGeometry(points);

  // ------------------------------------------------
  // SELECTED INTERNAL GLOW NEURONS
  // ------------------------------------------------

  const glowPositions = [];

  for (let i = 0; i < totalPoints; i++) {
    if (Math.random() < 0.18) {
      glowPositions.push(
        points[i * 3],
        points[i * 3 + 1],
        points[i * 3 + 2]
      );
    }
  }

  const glowGeometry = createPointGeometry(glowPositions);

  // ------------------------------------------------
  // BRIGHT NEURON CENTRES
  // ------------------------------------------------

  const brightPositions = [];

  for (let i = 0; i < totalPoints; i++) {
    if (Math.random() < 0.12) {
      brightPositions.push(
        points[i * 3],
        points[i * 3 + 1],
        points[i * 3 + 2]
      );
    }
  }

  const brightGeometry = createPointGeometry(brightPositions);

  // ------------------------------------------------
  // NEURONAL CONNECTION GENERATION
  // ------------------------------------------------

  const cellSize = 0.13;
  const buckets = new Map();

  function getCell(x, y, z) {
    return [
      Math.floor(x / cellSize),
      Math.floor(y / cellSize),
      Math.floor(z / cellSize),
    ].join(",");
  }

  for (let i = 0; i < totalPoints; i++) {
    const key = getCell(
      points[i * 3],
      points[i * 3 + 1],
      points[i * 3 + 2]
    );

    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(i);
  }

  const linePositions = [];
  const maxDistance = 0.115;

  for (let i = 0; i < totalPoints; i++) {
    const ax = points[i * 3];
    const ay = points[i * 3 + 1];
    const az = points[i * 3 + 2];

    const cx = Math.floor(ax / cellSize);
    const cy = Math.floor(ay / cellSize);
    const cz = Math.floor(az / cellSize);

    const neighbours = [];

    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          const key = `${cx + dx},${cy + dy},${cz + dz}`;
          const bucket = buckets.get(key);

          if (!bucket) continue;

          for (const j of bucket) {
            if (j <= i) continue;

            const bx = points[j * 3];
            const by = points[j * 3 + 1];
            const bz = points[j * 3 + 2];

            const distance = Math.sqrt(
              (ax - bx) ** 2 +
              (ay - by) ** 2 +
              (az - bz) ** 2
            );

            if (distance < maxDistance) {
              neighbours.push({ j, distance });
            }
          }
        }
      }
    }

    neighbours.sort((a, b) => a.distance - b.distance);

    neighbours.slice(0, 2).forEach(({ j }) => {
      linePositions.push(
        ax, ay, az,
        points[j * 3],
        points[j * 3 + 1],
        points[j * 3 + 2]
      );
    });
  }

  const lineGeometry = new THREE.BufferGeometry();

  lineGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(linePositions, 3)
  );

  return {
    pointGeometry,
    glowGeometry,
    brightGeometry,
    edgeGeometry,
    lineGeometry,
  };
}

// --------------------------------------------------
// MAIN NEURONAL BRAIN COMPONENT
// --------------------------------------------------

function NeuralStructure() {
  const brainRef = useRef();

  const neuralBrain = useMemo(
    () => buildNeuralBrain(),
    []
  );

  // Continuous 360-degree rotation.
  useFrame((state, delta) => {
    if (!brainRef.current) return;

    brainRef.current.rotation.y -= delta * 0.38;

    brainRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.35) * 0.025;
  });

  return (
    <group ref={brainRef}>

      {/* Purple outer neurons: no glow */}
      <points
        geometry={neuralBrain.edgeGeometry}
        renderOrder={1}
      >
        <pointsMaterial
          color="#C1A0FF"
          size={0.048}
          transparent
          opacity={0.94}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* White neuronal connections */}
      <lineSegments
        geometry={neuralBrain.lineGeometry}
        renderOrder={2}
      >
        <lineBasicMaterial
          color="#EDE7FF"
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </lineSegments>

      {/* Main prominent lavender neurons */}
      <points
        geometry={neuralBrain.pointGeometry}
        renderOrder={3}
      >
        <pointsMaterial
          color="#B18AFF"
          size={0.042}
          transparent
          opacity={0.82}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Internal purple neuronal glow retained */}
      <points
        geometry={neuralBrain.glowGeometry}
        renderOrder={4}
      >
        <pointsMaterial
          color="#A16BFF"
          size={0.10}
          transparent
          opacity={0.58}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Bright neuronal centres */}
      <points
        geometry={neuralBrain.brightGeometry}
        renderOrder={5}
      >
        <pointsMaterial
          color="#E8DCFF"
          size={0.014}
          transparent
          opacity={1}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

    </group>
  );
}

// --------------------------------------------------
// CANVAS
// --------------------------------------------------

export default function NeuralBrain() {
  return (
    <div
      style={{
        width: "100%",
        height: "520px",
        background: "transparent",
      }}
    >
      <Canvas
        camera={{
          position: [0, 0, 4.3],
          fov: 42,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        <ambientLight intensity={0.8} />
        <NeuralStructure />
      </Canvas>
    </div>
  );
}

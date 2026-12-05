import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import Computer from "./Computer";
import { hasWebGL2 } from "../webgl";

const ContactExperience = () => {
  if (!hasWebGL2()) return null;

  return (
    <Canvas shadows camera={{ position: [0, 3, 7], fov: 45 }}>
      <ambientLight intensity={0.75} color="#f1eaff" />

      <directionalLight
        position={[-3, 7, 5]}
        castShadow
        intensity={2.2}
        color="#ffdfbc"
      />
      <directionalLight position={[5, 5, -4]} intensity={1.7} color="#b9bcff" />

      <OrbitControls
        enableZoom={false}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2}
      />

      <group scale={[1, 1, 1]}>
        <mesh
          receiveShadow
          position={[0, -1.5, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[30, 30]} />
          <shadowMaterial color="#030208" opacity={0.34} />
        </mesh>
      </group>

      <group scale={0.03} position={[0, -1.49, -2]} castShadow>
        <Computer />
      </group>
    </Canvas>
  );
};

export default ContactExperience;

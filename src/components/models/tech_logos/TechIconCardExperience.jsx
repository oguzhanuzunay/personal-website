import { Center, Environment, Float, OrbitControls, useGLTF } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useEffect } from 'react';
import { MeshStandardMaterial } from 'three';

const TechIconCardExperience = ({ model }) => {
  const { scene } = useGLTF(model.modelPath);
  const { meshColor } = model;

  useEffect(() => {
    if (!meshColor) return;

    const mesh = scene.getObjectByName('Object_5');
    const originalMaterial = mesh.material;
    const material = new MeshStandardMaterial({ color: meshColor });
    mesh.material = material;

    return () => {
      mesh.material = originalMaterial;
      material.dispose();
    };
  }, [scene, meshColor]);

  return (
    <Canvas>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={2} />
      <Environment preset="city" />

      <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
        <Center>
          <group scale={model.scale} rotation={model.rotation}>
            <primitive object={scene} />
          </group>
        </Center>
      </Float>

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
};

export default TechIconCardExperience;

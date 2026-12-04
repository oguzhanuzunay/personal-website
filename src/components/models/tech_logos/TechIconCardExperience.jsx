import { Center, useGLTF } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState } from 'react';
import { useMediaQuery } from 'react-responsive';

import { attachDracoDecoder } from '../draco';
import { hasWebGL2 } from '../webgl';

const SkillModel = ({ model, reducedMotion }) => {
  const { scene } = useGLTF(model.modelPath, false, true, attachDracoDecoder);
  const sway = useRef(null);

  useFrame(({ clock }) => {
    if (reducedMotion) return;

    const phase = clock.elapsedTime * 0.65;
    sway.current.rotation.x = Math.sin(phase * 0.8) * (Math.PI / 30);
    sway.current.rotation.y = Math.sin(phase) * (Math.PI / 7.5);
  });

  return (
    <group key={reducedMotion} ref={sway}>
      <Center>
        <group scale={model.scale} rotation={model.rotation}>
          <primitive object={scene} />
        </group>
      </Center>
    </group>
  );
};

const SkillCanvas = ({ model }) => {
  const reducedMotion = useMediaQuery({ query: '(prefers-reduced-motion: reduce)' });

  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 6], zoom: 50 }}
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? 'demand' : 'always'}
    >
      <hemisphereLight args={['#f5f8ff', '#b6b9c9', 1.6]} />
      <directionalLight position={[3, 5, 6]} intensity={3} />
      <directionalLight position={[-4, 2, 2]} intensity={1.4} />
      <Suspense fallback={null}>
        <SkillModel model={model} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  );
};

const TechIconCardExperience = ({ model }) => {
  const iconRef = useRef(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    if (!window.IntersectionObserver || !hasWebGL2()) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        useGLTF.preload(model.modelPath, false, true, attachDracoDecoder);
      }
      setIsNear(entry.isIntersecting);
    }, { rootMargin: '180px 0px' });

    observer.observe(iconRef.current);
    return () => observer.disconnect();
  }, [model.modelPath]);

  return (
    <div ref={iconRef} className="tech-icon-wrapper" aria-hidden="true">
      {isNear && <SkillCanvas model={model} />}
    </div>
  );
};

export default TechIconCardExperience;

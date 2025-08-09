import React, { useRef, useLayoutEffect } from 'react';
import { useGLTF, useScroll } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';

export function Office(props) {
  const ref = useRef(); // For animating group position
  const tl = useRef();  // For timeline
  const scroll = useScroll(); // Scroll offset

  const { nodes, materials } = useGLTF('/models/WawaOffice.glb'); // ✅ Use '/' not './'

  // Safe values
  const FLOOR_HEIGHT = 2.2;
  const NB_FLOORS = 3;

  // Animate with scroll
  useFrame(() => {
    if (tl.current) {
      tl.current.seek(scroll.offset * tl.current.duration());
    }
  });

  useLayoutEffect(() => {
    if (!ref.current) return;

    tl.current = gsap.timeline();
    tl.current.to(ref.current.position, {
      y: -FLOOR_HEIGHT * (NB_FLOORS - 1),
      duration: 2,
      ease: 'power1.inOut'
    });
  }, []);

  return (
    <group {...props} dispose={null} ref={ref}>
      <mesh geometry={nodes['01_office'].geometry} material={materials['01']} />
      <mesh geometry={nodes['02_library'].geometry} material={materials['02']} position={[0, 2.114, -2.23]} />
      <mesh geometry={nodes['03_attic'].geometry} material={materials['03']} position={[-1.97, 4.227, -2.199]} />
    </group>
  );
}

useGLTF.preload('/models/WawaOffice.glb'); // ✅ Use '/' not './'

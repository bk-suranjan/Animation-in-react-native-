import React from 'react'
import {OrbitControls, ScrollControls} from '@react-three/drei'
import { Office } from './Office'

const Experiences = () => {
  return (
    <>
    <ambientLight intensity={1} />

    <OrbitControls enableZoom={false} />
    <ScrollControls  pages={3} damping={0.25}>
   {/* <mesh >
    <boxGeometry  />
   
   </mesh> */}
    <Office />

   </ScrollControls>
   </>
  )
}

export default Experiences
import React from 'react'
import {Canvas} from '@react-three/fiber'
import Experiences from './components/Experiences'

const App = () => {
  return (
    <Canvas camera={{
      fov:64,
      position:[2.3,1.5,2.3]
    }}>
   <Experiences />
    </Canvas>
  )
}

export default App
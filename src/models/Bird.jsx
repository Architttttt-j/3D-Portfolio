import {useRef , useEffect} from 'react'
import birdScene from '../../assets/3d/eagle.glb'
import { useAnimations, useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'


const Bird = () => {
    const birdRef = useRef();
    const {scene , animations } = useGLTF(birdScene);
    const {actions} = useAnimations(animations , birdRef);

    useEffect(()=>{
      if (!actions) return 
      const firstAction = actions[Object.keys(actions)[0]]
      firstAction?.play()
      // Rotate only the scene/model, not the mesh
      scene.rotation.y = Math.PI;
    })

    useFrame((state) => {
      // moving in a sinusoidal wave
      if (!birdRef.current) return;
      
      const { clock, camera } = state;
      
      birdRef.current.position.y = Math.sin(clock.elapsedTime) * 0.2 + 2 ;
      if(birdRef.current.position.x > camera.position.x + 10){
        birdRef.current.rotation.y = Math.PI;
      } else if (birdRef.current.position.x < camera.position.x - 10){
        birdRef.current.rotation.y = 0;
      }

      if(birdRef.current.rotation.y === Math.PI){
        birdRef.current.position.x -= 0.01;
        birdRef.current.position.z += 0.01 ;
      } else {
        birdRef.current.position.x += 0.01 ;
        birdRef.current.position.z -= 0.01 ;
      }
      }
)

  return (
    <mesh position={[-5 , 2 , 1]} 
    scale = {[0.4 , 0.4 , 0.4]}
    ref = {birdRef}
    >
        <primitive object = {scene} />
    </mesh>
  )
}

export default Bird

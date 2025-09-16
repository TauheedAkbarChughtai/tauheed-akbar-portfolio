// src/components/WarpImage.tsx

import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { ShaderMaterial, Vector2 } from 'three';

// This is the vertex shader. It's standard for a 2D plane effect.
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// This is the fragment shader. It does all the visual magic.
const fragmentShader = `
  varying vec2 vUv;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform sampler2D u_texture;

  mat2 m = mat2( 0.80,  0.60, -0.60,  0.80 );
  float noise(in vec2 st) {
      vec2 i = floor(st); vec2 f = fract(st);
      vec2 u = f*f*(3.0-2.0*f);
      return mix( mix( fract(sin(dot(i + vec2(0.0,0.0), vec2(12.9898,78.233))) * 43758.5453), 
                       fract(sin(dot(i + vec2(1.0,0.0), vec2(12.9898,78.233))) * 43758.5453), u.x),
                  mix( fract(sin(dot(i + vec2(0.0,1.0), vec2(12.9898,78.233))) * 43758.5453), 
                       fract(sin(dot(i + vec2(1.0,1.0), vec2(12.9898,78.233))) * 43758.5453), u.x), u.y);
  }
  float fbm( vec2 p ) {
      float f = 0.0;
      f += 0.5000 * noise( p ); p = m * p * 2.02;
      f += 0.2500 * noise( p );
      return f / 0.75;
  }

  void main() {
    vec2 warp_uv = vUv * 2.0;
    float warp_strength = fbm(warp_uv + u_time * 0.1);
    vec2 distorted_uv = vUv + warp_strength * 0.03;
    vec4 texture_color = texture2D(u_texture, distorted_uv);
    float vignette = distance(vUv, vec2(0.5));
    vignette = smoothstep(0.4, 0.7, vignette);
    gl_FragColor = vec4(texture_color.rgb, texture_color.a * (1.0 - vignette));
  }
`;

interface WarpImageProps {
  imageUrl: string;
}

const WarpImage: React.FC<WarpImageProps> = ({ imageUrl }) => {
  const materialRef = useRef<ShaderMaterial>(null);
  const texture = useTexture(imageUrl);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0.0 },
      u_mouse: { value: new Vector2(0.5, 0.5) },
      u_texture: { value: texture },
    }),
    [texture]
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value = state.clock.getElapsedTime();
      materialRef.current.uniforms.u_mouse.value.x = state.mouse.x * 0.5 + 0.5;
      materialRef.current.uniforms.u_mouse.value.y = state.mouse.y * 0.5 + 0.5;
    }
  });

  // This logic for portrait aspect ratio was correct.
  const imageAspect = 1280 / 960; // height / width
  const planeScale: [number, number, number] = [viewport.height / imageAspect, viewport.height, 1];

  return (
    // THE ONLY CHANGE: Apply the calculated scale to the mesh.
    <mesh scale={planeScale}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        ref={materialRef}
        args={[{ uniforms, vertexShader, fragmentShader }]}
        transparent={true}
      />
    </mesh>
  );
};

export default WarpImage;
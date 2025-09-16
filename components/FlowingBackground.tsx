// src/components/flowingbackground.tsx

import React, { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber';
import { Plane } from '@react-three/drei';
import { Vector2, ShaderMaterial, Color } from 'three';

extend({ ShaderMaterial });

// Props for ShaderScene now include the onReady callback
interface ShaderSceneProps {
  onMaterialReady: (material: ShaderMaterial) => void;
}

const ShaderScene: React.FC<ShaderSceneProps> = ({ onMaterialReady }) => {
    const materialRef = useRef<ShaderMaterial>(null);
    const { viewport, size } = useThree();

    // This useEffect is the key. It runs once when the material is created.
    useEffect(() => {
        if (materialRef.current) {
            console.log("SHADER SCENE: Material is ready. Calling onMaterialReady callback now.");
            onMaterialReady(materialRef.current);
        }
    }, [onMaterialReady]); // Dependency array ensures it runs correctly

    const uniforms = useMemo(
        () => ({
            u_time: { value: 0.0 },
            u_mouse: { value: new Vector2(0.5, 0.5) },
            u_resolution: { value: new Vector2(size.width * window.devicePixelRatio, size.height * window.devicePixelRatio) },
            u_color_mix: { value: new Color('#3C6157') }, // Default color is Jade
        }),
        [size]
    );

    useFrame((state) => {
        const { clock, mouse } = state;
        if (materialRef.current) {
            materialRef.current.uniforms.u_time.value = clock.getElapsedTime();
            materialRef.current.uniforms.u_mouse.value.x = mouse.x * 0.5 + 0.5;
            materialRef.current.uniforms.u_mouse.value.y = mouse.y * 0.5 + 0.5;
        }
    });



    const vertexShader = `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `;

    const fragmentShader = `
        precision highp float;
        uniform float u_time;
        uniform vec2 u_mouse;
        uniform vec2 u_resolution;
        uniform vec3 u_color_mix;
        varying vec2 vUv;

        // --- Noise & Color Functions ---
        float random(vec2 st) { return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123); }
        mat2 m = mat2( 0.80,  0.60, -0.60,  0.80 );
        float noise(in vec2 st) {
            vec2 i = floor(st); vec2 f = fract(st);
            vec2 u = f*f*(3.0-2.0*f);
            return mix( mix( random( i + vec2(0.0,0.0) ), random( i + vec2(1.0,0.0) ), u.x),
                        mix( random( i + vec2(0.0,1.0) ), random( i + vec2(1.0,1.0) ), u.x), u.y);
        }
        float fbm( vec2 p ) {
            float f = 0.0;
            f += 0.5000 * noise( p ); p = m * p * 2.02;
            f += 0.2500 * noise( p ); p = m * p * 2.03;
            f += 0.1250 * noise( p );
            return f / 0.9375;
        }
        vec3 color_dark = vec3(0.101, 0.098, 0.098);
        vec3 color_khaki = vec3(0.541, 0.498, 0.423);
        vec3 color_ochre = vec3(0.419, 0.368, 0.290);
        vec3 color_jade = vec3(0.235, 0.380, 0.341); // Jade color defined

        vec3 getFabricColor(vec2 uv) {
            vec2 motion_vec_1 = vec2(cos(u_time * 0.1), sin(u_time * 0.08)) * 0.1;
            float flow_layer_1 = fbm(uv * 1.0 + motion_vec_1);

            vec2 motion_vec_2 = vec2(sin(u_time * -0.06), cos(u_time * 0.12)) * 0.15;
            float flow_layer_2 = fbm(uv * 1.2 + motion_vec_2);
            
            vec2 final_flow_uv = uv + vec2(flow_layer_1, flow_layer_2) * 0.2;

            float noise_pattern = fbm(final_flow_uv * vec2(1.5, 2.5) + u_time * 0.05);
            float silky_bands = sin(noise_pattern * 10.0 + u_time * 0.2);
            silky_bands = smoothstep(0.1, 0.9, silky_bands);
            float final_pattern = mix(noise_pattern, silky_bands, 0.6);
            
            vec3 color = mix(color_dark, color_ochre, smoothstep(0.2, 0.4, final_pattern));
            color = mix(color, color_khaki, smoothstep(0.4, 0.6, final_pattern));
            // *** THE FIX IS HERE: This line is now active ***
            color = mix(color, color_jade, smoothstep(0.6, 0.8, final_pattern)); 
            color += (random(uv) - 0.5) * 0.08;
            return color;
        }

        void main() {
            vec2 to_mouse = u_mouse - vUv;
            float dist_to_mouse = length(to_mouse);
            vec2 vortex_vector = vec2(-to_mouse.y, to_mouse.x);
            float vortex_strength = smoothstep(0.3, 0.0, dist_to_mouse);
            vec2 final_uv = vUv + (vortex_vector * vortex_strength * 0.7);
            
            vec3 fabric_color = getFabricColor(final_uv);

            vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
            vec2 mouse_centered = (u_mouse - 0.5) * 2.0;
            float sphere_drift_radius = 0.05;
            float sphere_drift_speed = 0.25;
            vec2 sphere_drift = vec2(cos(u_time * sphere_drift_speed), sin(u_time * sphere_drift_speed)) * sphere_drift_radius;
            float parallax_strength = 0.15;
            vec2 sphere_parallax = mouse_centered * parallax_strength * -1.0;
            vec2 sphere_base_pos = vec2(1.1, 1.1) * aspect;
            vec2 sphere_center = sphere_base_pos + sphere_drift + sphere_parallax;
            float sphere_radius = 1.0;
            
            float d_sphere = distance(vUv * aspect, sphere_center);
            vec3 final_color = fabric_color;

            if (d_sphere < sphere_radius) {
                float sphere_alpha = 1.0 - smoothstep(sphere_radius - 0.005, sphere_radius, d_sphere);
                vec2 sphere_uv = (vUv * aspect - sphere_center) / sphere_radius;
                float sphere_z = sqrt(1.0 - clamp(dot(sphere_uv, sphere_uv), 0.0, 1.0));
                vec3 normal = vec3(sphere_uv, sphere_z);

                float refract_strength = 0.1 * sphere_z;
                vec3 refracted_color;
                refracted_color.r = getFabricColor(final_uv - normal.xy * (refract_strength * 1.05)).r;
                refracted_color.g = getFabricColor(final_uv - normal.xy * refract_strength).g;
                refracted_color.b = getFabricColor(final_uv - normal.xy * (refract_strength * 0.95)).b;

                vec3 view_dir = vec3(0.0, 0.0, 1.0);
                float fresnel = 1.0 - dot(normal, view_dir);
                fresnel = pow(fresnel, 4.0);
                float rim_intensity = fresnel * 1.5;
                vec3 light_dir = normalize(vec3(0.5, 0.5, 1.0));
                float specular = pow(clamp(dot(reflect(vec3(0.0, 0.0, -1.0), normal), light_dir), 0.0, 1.0), 64.0);
                vec3 highlight = vec3(1.0) * specular * 0.8;
                float volume_falloff = pow(sphere_z, 0.5);
                vec3 sphere_color = refracted_color * (volume_falloff + rim_intensity) + highlight;
                
                final_color = mix(fabric_color, sphere_color, sphere_alpha);
            }
            
            // Apply the color mix from the uniform at the very end
            final_color = mix(final_color, u_color_mix, 0.3);
            gl_FragColor = vec4(final_color, 1.0);
        }
    `;

    return (
        <Plane args={[viewport.width, viewport.height]}>
            <shaderMaterial
                ref={materialRef}
                args={[{ uniforms, vertexShader, fragmentShader }]}
                key={fragmentShader}
            />
        </Plane>
    );
};

// Props for the main component
interface FlowingBackgroundProps {
    onMaterialReady: (material: ShaderMaterial) => void;
}

const FlowingBackground: React.FC<FlowingBackgroundProps> = ({ onMaterialReady }) => {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }} dpr={[1, 1.5]}>
                <ShaderScene onMaterialReady={onMaterialReady} />
            </Canvas>
        </div>
    );
};

export default FlowingBackground;
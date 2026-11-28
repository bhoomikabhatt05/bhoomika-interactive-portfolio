"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

const AnimeFilmShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uGrainIntensity: { value: 0.022 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uGrainIntensity;
    varying vec2 vUv;

    float rand(vec2 co) {
      return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);

      // Subtle 90s anime film grain
      float grain = (rand(vUv + fract(uTime * 0.37)) - 0.5) * uGrainIntensity;
      tex.rgb += grain;

      // Gentle cinematic vignette
      vec2 centered = vUv - 0.5;
      float vig = smoothstep(0.95, 0.28, length(centered));
      tex.rgb *= mix(0.84, 1.0, vig);

      gl_FragColor = tex;
    }
  `,
};

interface PostProcessingProps {
  reducedMotion: boolean;
}

export default function PostProcessing({ reducedMotion }: PostProcessingProps) {
  const { gl, scene, camera, size } = useThree();
  const composerRef = useRef<EffectComposer | null>(null);
  const filmPassRef = useRef<ShaderPass | null>(null);

  useEffect(() => {
    const comp = new EffectComposer(gl);
    comp.addPass(new RenderPass(scene, camera));

    const bloom = new UnrealBloomPass(
      new THREE.Vector2(size.width, size.height),
      0.18,
      0.45,
      0.94
    );
    comp.addPass(bloom);

    const filmPass = new ShaderPass(AnimeFilmShader);
    comp.addPass(filmPass);
    comp.addPass(new OutputPass());

    composerRef.current = comp;
    filmPassRef.current = filmPass;

    return () => {
      composerRef.current = null;
      filmPassRef.current = null;
      comp.dispose();
    };
  }, [gl, scene, camera, size.width, size.height]);

  useFrame((state) => {
    if (filmPassRef.current?.uniforms?.uTime) {
      filmPassRef.current.uniforms.uTime.value = reducedMotion
        ? 0
        : state.clock.getElapsedTime();
    }
    composerRef.current?.render();
  }, 1);

  return null;
}

import * as THREE from 'three'

/** Path-traced light is stored as sqrt(value / RANGE); weights must match tools/hero_grade.py so stills and 3D agree. */
export const LIGHT = { range: 8, day: 0.8, dusk: [0.35, 0.55, 1.0].map((v) => v * 0.035) as [number, number, number], lampDay: 0.35 }

export interface LightUniforms {
  [key: string]: THREE.IUniform
  uSun: THREE.IUniform<THREE.Texture>; uLamp: THREE.IUniform<THREE.Texture>; uDepth: THREE.IUniform<THREE.Texture | null>
  uBake: THREE.IUniform<THREE.Matrix4>; uDay: THREE.IUniform<number>; uLampOn: THREE.IUniform<number>
}

/**
 * A physically based material whose light comes from the path-traced passes, projected from the camera they were traced from.
 * Surfaces that camera could not see fall back to live PBR lighting, so small camera moves reveal true parallax.
 */
export function lit(source: THREE.MeshStandardMaterial, u: LightUniforms, glow = false) {
  const m = new THREE.MeshStandardMaterial({ color: source.color, roughness: source.roughness, metalness: source.metalness, side: THREE.DoubleSide })
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform mat4 uBake; varying vec4 vBake;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvBake = uBake * modelMatrix * vec4(transformed, 1.0);')
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform sampler2D uSun, uLamp, uDepth; uniform float uDay, uLampOn; varying vec4 vBake;
        float eye(float d) { return 3.0 / (30.0 - d * 29.9); }
        // Distance to the closest thing around a point: catches silhouettes a few pixels early, so no light bleeds past them.
        float nearest(vec2 p, vec2 o) {
          float d = texture2D(uDepth, p).r;
          d = min(d, min(texture2D(uDepth, p + o).r, texture2D(uDepth, p - o).r));
          vec2 k = vec2(o.x, -o.y);
          return eye(min(d, min(texture2D(uDepth, p + k).r, texture2D(uDepth, p - k).r)));
        }
        vec3 mixLight(vec3 sun, vec3 lamp) {
          vec3 dusk = vec3(${LIGHT.dusk.map((n) => n.toFixed(5)).join(',')});
          return sun * mix(dusk, vec3(${LIGHT.day.toFixed(3)}), uDay) + lamp * uLampOn * mix(1.0, ${LIGHT.lampDay.toFixed(3)}, uDay);
        }
        vec3 pass(sampler2D t, vec2 uv, float lod) { vec3 c = textureLod(t, uv, lod).rgb; return c * c * ${LIGHT.range.toFixed(1)}; }
        vec3 film(vec3 x) { x = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14); return pow(clamp(x, 0.0, 1.0), vec3(1.0 / 2.2)); }`)
      .replace('#include <opaque_fragment>', `
        vec3 ndc = vBake.xyz / vBake.w * 0.5 + 0.5;
        vec2 p = clamp(ndc.xy, 0.001, 0.999);
        float here = eye(ndc.z), slack = 0.05 + here * 0.012, seen = 0.0;
        vec2 px = 1.0 / vec2(textureSize(uDepth, 0));
        for (int i = 0; i < 3; i++) seen += step(here - nearest(p, px * (0.8 + 0.9 * float(i))), slack) / 3.0;
        vec3 traced = mixLight(pass(uSun, p, 0.0), pass(uLamp, p, 0.0)), live = vec3(0.0);
        if (seen < 0.999) {
          // Newly revealed surface: borrow light from the nearest parts of the same surface that were traced.
          vec3 sum = vec3(0.0); float w = 0.0;
          for (int i = 0; i < 24; i++) {
            float a = float(i) * 2.39996, r = 0.006 + 0.0034 * float(i);
            vec2 q = clamp(p + vec2(cos(a) * 0.5625, sin(a)) * r, 0.001, 0.999);
            float gap = abs(here - nearest(q, px * 2.6));
            float k = exp(-gap * 5.0) / (r * r);
            sum += mixLight(pass(uSun, q, 1.5), pass(uLamp, q, 1.5)) * k; w += k;
          }
          live = mix(outgoingLight * mix(0.12, 0.5, uDay), sum / max(w, 1e-4), clamp(w * 0.002, 0.0, 0.92));
        }
        gl_FragColor = vec4(film(mix(live, traced, seen)${glow ? ' + vec3(6.0, 4.6, 3.2) * uLampOn' : ''}), 1.0);`)
      .replace('#include <tonemapping_fragment>', '').replace('#include <colorspace_fragment>', '')
  }
  m.customProgramCacheKey = () => (glow ? 'lit-glow' : 'lit')
  return m
}

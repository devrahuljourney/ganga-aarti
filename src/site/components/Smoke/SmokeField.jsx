import { useEffect, useRef } from 'react';
import { decayTrail, pointer } from '../../../lib/pointer';
import { fragmentShader, vertexShader } from './smokeShader';
import { smokeState } from './smokeState';
import './SmokeField.css';

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
  return shader;
}

function createProgram(gl) {
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexShader));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentShader));
  gl.linkProgram(program);
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const names = ['uResolution', 'uTime', 'uAmount', 'uScroll', 'uTintA', 'uTintB', 'uTrail'];
  return Object.fromEntries(names.map(name => [name, gl.getUniformLocation(program, name)]));
}

export default function SmokeField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
    if (!gl) return undefined;
    let uniforms;
    try {
      uniforms = createProgram(gl);
    } catch {
      return undefined;
    }
    const scale = window.innerWidth < 760 ? 0.3 : 0.45;
    const trail = new Float32Array(48);
    let frame = 0;
    let last = performance.now();

    const resize = () => {
      canvas.width = Math.max(1, Math.round(window.innerWidth * scale));
      canvas.height = Math.max(1, Math.round(window.innerHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const render = now => {
      const dt = Math.min(64, now - last);
      last = now;
      decayTrail(dt);
      pointer.trail.forEach((point, i) => trail.set([point.x, point.y, point.life], i * 3));
      gl.uniform2f(uniforms.uResolution, canvas.width, canvas.height);
      gl.uniform1f(uniforms.uTime, now / 1000);
      gl.uniform1f(uniforms.uAmount, smokeState.amount);
      gl.uniform1f(uniforms.uScroll, window.scrollY / window.innerHeight);
      gl.uniform3fv(uniforms.uTintA, smokeState.tintA);
      gl.uniform3fv(uniforms.uTintB, smokeState.tintB);
      gl.uniform3fv(uniforms.uTrail, trail);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = requestAnimationFrame(render);
    };

    const visibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', visibility);
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  return <canvas ref={ref} className="smoke-field" aria-hidden="true" />;
}

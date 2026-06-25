import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
const LOADING_MESSAGES = [
    "Scanning public records...",
    "Checking financial databases...",
    "Analyzing risk patterns...",
    "Cross-referencing reports...",
    "Computing trust score...",
];
const VERTEX_SHADER = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;
const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;

  uniform vec2 uRes;
  uniform float uTime;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  vec2 hash22(vec2 p) {
    float n = hash12(p);
    return vec2(n, hash12(p + n + 19.19));
  }

  float softCircle(vec2 p, float r, float aa) {
    float dist = length(p);
    return 1.0 - smoothstep(r - aa, r + aa, dist);
  }

  void main() {
    vec2 uv = vUv;
    // Very light gray background
    vec3 bg = vec3(0.96, 0.96, 0.965);

    float cellPx = 9.0;
    vec2 gridP = (uv * uRes) / cellPx;
    vec2 cell = floor(gridP);
    vec2 f = fract(gridP) - 0.5;

    vec2 r = hash22(cell);
    // 10% larger dots
    float radius = mix(0.11, 0.16, r.x);
    float aa = 1.1 / cellPx;
    float dotVal = softCircle(f, radius, aa);

    float t = uTime;
    float cellRand = hash12(cell + vec2(17.0, 3.0));

    // Shimmer: every dot gently pulses
    float shimmerPhase = r.y * 6.28318 + cellRand * 6.0;
    float shimmer = 0.85 + 0.15 * sin(t * (0.6 + 0.4 * r.x) + shimmerPhase);

    // Sparkle gate: ~5% of dots sparkle brightly at any moment
    float gate = 0.5 + 0.5 * sin(t * (1.35 + 0.85 * r.y) + cellRand * 12.0);
    float brightSel = smoothstep(0.92, 0.999, gate);

    // Glint on sparkle core
    float glintWave = 0.5 + 0.5 * sin(t * (1.05 + 0.70 * r.y) + cellRand * 19.0);
    float glint = pow(smoothstep(0.88, 1.0, glintWave), 7.0);
    float core = softCircle(f, radius * 0.55, aa);
    glint *= core * brightSel;

    // Swell on bright dots
    float swell = 1.0 + brightSel * (0.18 + 0.12 * r.x);
    float dotActive = softCircle(f, radius * swell, aa);

    // 5 brand colors: #FD9700, #FF4400, #FF2469, #C65CFF, #0092FF
    vec3 c0 = vec3(0.992, 0.592, 0.0);    // #FD9700 orange
    vec3 c1 = vec3(1.0, 0.267, 0.0);      // #FF4400 red-orange
    vec3 c2 = vec3(1.0, 0.141, 0.412);    // #FF2469 pink
    vec3 c3 = vec3(0.776, 0.361, 1.0);    // #C65CFF purple
    vec3 c4 = vec3(0.0, 0.573, 1.0);      // #0092FF blue

    // Pick one of 5 colors per dot (stable per cell)
    float pick = floor(r.x * 5.0);
    vec3 dotColor =
      (pick < 1.0) ? c0 :
      (pick < 2.0) ? c1 :
      (pick < 3.0) ? c2 :
      (pick < 4.0) ? c3 :
      c4;

    // Base dots: pastel version (mix with white)
    vec3 baseDotColor = mix(vec3(0.88), dotColor, 0.30) * shimmer;

    // Sparkle dots: more vivid
    vec3 sparkleColor = mix(vec3(1.0), dotColor, 0.85);

    vec3 col = bg;

    // Uniform base dots everywhere
    col = mix(col, baseDotColor, dotVal * 0.45);

    // Sparkle overlay
    col = mix(col, sparkleColor, dotActive * brightSel * 0.7);
    col = mix(col, sparkleColor * 0.9, core * brightSel * 0.5);
    col = mix(col, sparkleColor * 0.85, glint * 0.4);

    gl_FragColor = vec4(col, 1.0);
  }
`;
function compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader)
        throw new Error("Failed to create shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const info = gl.getShaderInfoLog(shader) || "(no log)";
        gl.deleteShader(shader);
        throw new Error(`Shader compile failed: ${info}`);
    }
    return shader;
}
function createProgram(gl) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!program)
        throw new Error("Failed to create program");
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const info = gl.getProgramInfoLog(program) || "(no log)";
        gl.deleteProgram(program);
        throw new Error(info);
    }
    return program;
}
export function ScoreComputingAnimation() {
    const canvasRef = useRef(null);
    const measureRef = useRef(null);
    const [msgIndex, setMsgIndex] = useState(0);
    const [pillWidth, setPillWidth] = useState("auto");
    useEffect(() => {
        const interval = setInterval(() => {
            setMsgIndex((i) => (i + 1) % LOADING_MESSAGES.length);
        }, 800);
        return () => clearInterval(interval);
    }, []);
    // biome-ignore lint/correctness/useExhaustiveDependencies: re-measure pill width when message changes
    useEffect(() => {
        if (measureRef.current) {
            setPillWidth(measureRef.current.offsetWidth);
        }
    }, [msgIndex]);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const gl = canvas.getContext("webgl", {
            antialias: false,
            alpha: false,
            premultipliedAlpha: false,
        });
        if (!gl)
            return;
        let program;
        try {
            program = createProgram(gl);
        }
        catch {
            return;
        }
        // biome-ignore lint/correctness/useHookAtTopLevel: gl.useProgram is a WebGL API call, not a React hook
        gl.useProgram(program);
        const posLoc = gl.getAttribLocation(program, "aPos");
        const timeLoc = gl.getUniformLocation(program, "uTime");
        const resLoc = gl.getUniformLocation(program, "uRes");
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
        gl.clearColor(0.96, 0.96, 0.965, 1.0);
        function resize() {
            if (!canvas || !gl)
                return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const rect = canvas.getBoundingClientRect();
            const w = Math.floor(rect.width * dpr);
            const h = Math.floor(rect.height * dpr);
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
                gl.viewport(0, 0, w, h);
            }
            gl.uniform2f(resLoc, canvas.width, canvas.height);
        }
        resize();
        let animId;
        const start = performance.now();
        function frame(now) {
            if (!gl)
                return;
            resize();
            gl.uniform1f(timeLoc, (now - start) / 1000);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            animId = requestAnimationFrame(frame);
        }
        animId = requestAnimationFrame(frame);
        return () => {
            cancelAnimationFrame(animId);
            gl.deleteProgram(program);
            gl.deleteBuffer(buffer);
        };
    }, []);
    return (<div className="relative w-full rounded-lg overflow-hidden" style={{ height: 168 }}>
			<canvas ref={canvasRef} className="absolute inset-0 w-full h-full"/>
			<div className="absolute inset-0 flex items-center justify-center">
				{/* Hidden measurer for the current message width */}
				<span ref={measureRef} aria-hidden className="absolute invisible whitespace-nowrap text-sm font-medium px-3">
					{LOADING_MESSAGES[msgIndex]}
				</span>
				<motion.div animate={{ width: pillWidth }} transition={{ duration: 0.3, ease: "easeInOut" }} className="bg-white rounded-full shadow-sm py-1.5 overflow-hidden">
					<AnimatePresence mode="wait">
						<motion.span key={msgIndex} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2, ease: "easeInOut" }} className="block text-sm font-medium text-ink-1 whitespace-nowrap text-center px-3">
							{LOADING_MESSAGES[msgIndex]}
						</motion.span>
					</AnimatePresence>
				</motion.div>
			</div>
		</div>);
}

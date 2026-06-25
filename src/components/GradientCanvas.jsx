import { useEffect, useRef } from "react";
const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;
const FRAGMENT_SHADER = `
  precision highp float;
  uniform float u_time;
  uniform vec2 u_resolution;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m; m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    uv.y = 1.0 - uv.y;
    float t = u_time * 0.12;

    float n1 = snoise(uv * 2.0 + vec2(t * 0.6, t * 0.4));
    float n2 = snoise(uv * 3.0 - vec2(t * 0.3, t * 0.7));
    float n3 = snoise(uv * 1.8 + vec2(t * 0.5, -t * 0.3));

    float blend = (n1 + n2 * 0.5 + n3 * 0.3) * 0.5 + 0.5;

    vec3 c1 = vec3(0.78, 0.88, 0.98);
    vec3 c2 = vec3(0.62, 0.76, 0.94);
    vec3 c3 = vec3(0.82, 0.90, 0.96);
    vec3 c4 = vec3(0.68, 0.82, 0.96);

    vec3 color;
    if (blend < 0.33) {
      color = mix(c1, c2, blend / 0.33);
    } else if (blend < 0.66) {
      color = mix(c2, c3, (blend - 0.33) / 0.33);
    } else {
      color = mix(c3, c4, (blend - 0.66) / 0.34);
    }

    float mask = smoothstep(0.0, 0.8, (uv.x * 0.7 + (1.0 - uv.y) * 0.6) - 0.25);
    mask *= smoothstep(1.0, 0.4, uv.y);

    vec3 white = vec3(1.0, 1.0, 1.0);
    vec3 final_color = mix(white, color, mask * 0.7);

    gl_FragColor = vec4(final_color, 1.0);
  }
`;
export function GradientCanvas({ className }) {
    const canvasRef = useRef(null);
    useEffect(() => {
        const cvs = canvasRef.current;
        if (!cvs)
            return;
        const ctx = cvs.getContext("webgl", { antialias: false, alpha: false });
        if (!ctx)
            return;
        function createShader(gl, type, source) {
            const shader = gl.createShader(type);
            if (!shader)
                throw new Error("Failed to create shader");
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            return shader;
        }
        const vs = createShader(ctx, ctx.VERTEX_SHADER, VERTEX_SHADER);
        const fs = createShader(ctx, ctx.FRAGMENT_SHADER, FRAGMENT_SHADER);
        const program = ctx.createProgram();
        if (!program)
            throw new Error("Failed to create program");
        ctx.attachShader(program, vs);
        ctx.attachShader(program, fs);
        ctx.linkProgram(program);
        // biome-ignore lint/correctness/useHookAtTopLevel: gl.useProgram is not a React hook
        ctx.useProgram(program);
        const buf = ctx.createBuffer();
        ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
        ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), ctx.STATIC_DRAW);
        const aPos = ctx.getAttribLocation(program, "a_position");
        ctx.enableVertexAttribArray(aPos);
        ctx.vertexAttribPointer(aPos, 2, ctx.FLOAT, false, 0, 0);
        const uTime = ctx.getUniformLocation(program, "u_time");
        const uRes = ctx.getUniformLocation(program, "u_resolution");
        let raf;
        const start = performance.now();
        function resize() {
            const dpr = Math.min(window.devicePixelRatio, 2);
            cvs.width = cvs.clientWidth * dpr;
            cvs.height = cvs.clientHeight * dpr;
            ctx.viewport(0, 0, cvs.width, cvs.height);
        }
        function frame() {
            const t = (performance.now() - start) / 1000;
            ctx.uniform1f(uTime, t);
            ctx.uniform2f(uRes, cvs.width, cvs.height);
            ctx.drawArrays(ctx.TRIANGLES, 0, 6);
            raf = requestAnimationFrame(frame);
        }
        resize();
        window.addEventListener("resize", resize);
        frame();
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            ctx.deleteBuffer(buf);
            ctx.deleteProgram(program);
            ctx.deleteShader(vs);
            ctx.deleteShader(fs);
        };
    }, []);
    return (<canvas ref={canvasRef} className={className ?? "absolute inset-0 w-full h-full"} style={{ zIndex: 0 }}/>);
}

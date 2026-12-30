<script lang="ts">
  import { prefersReducedMotion } from "svelte/motion";

  // One triangle that covers the whole canvas.
  const vertex = `#version 300 es
    void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0.0, 1.0); }`;

  const fragment = `#version 300 es
    precision highp float;
    uniform vec2 size;
    uniform float time;
    out vec4 color;

    void main() {
      vec2 uv = gl_FragCoord.xy / size;
      vec2 p = gl_FragCoord.xy / size.y;
      float t = 0.5 * time;
      p.y += 0.03 * sin(8.0 * p.x - t);
      float folds = 0.6 + 0.4 * sin(5.0 * (p.x + p.y + cos(3.0 * p.x + 5.0 * p.y) + 0.02 * t)
        + sin(20.0 * (p.x + p.y - 0.1 * t)));
      float vignette = sqrt(50.0 * uv.x * uv.y * (1.0 - uv.x) * (1.0 - uv.y));
      float light = 0.0086 * folds * vignette
        - 0.0049 * (1.0 - uv.y) * (1.0 + 0.25 * sin(time)) - 0.0005 * uv.y;
      light = max(light, 0.0);
      // Linear light to sRGB.
      color = vec4(vec3(light < 0.0031 ? 12.92 * light : 1.055 * pow(light, 1.0 / 2.4) - 0.055), 1.0);
    }`;

  function animate(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2");
    if (!gl) return;

    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment]
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    gl.useProgram(program);
    const size = gl.getUniformLocation(program, "size");
    const time = gl.getUniformLocation(program, "time");

    let frame = requestAnimationFrame(function draw(now) {
      frame = requestAnimationFrame(draw);
      const { clientWidth, clientHeight } = canvas;
      if (canvas.width !== clientWidth || canvas.height !== clientHeight) {
        canvas.width = clientWidth;
        canvas.height = clientHeight;
        gl.viewport(0, 0, clientWidth, clientHeight);
        gl.uniform2f(size, clientWidth, clientHeight);
      } else if (prefersReducedMotion.current) return;
      gl.uniform1f(time, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    });

    return () => cancelAnimationFrame(frame);
  }
</script>

<canvas class="fixed top-0 left-0 -z-10 h-screen w-screen" {@attach animate}></canvas>

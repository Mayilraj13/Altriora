declare module "@/lib/webgl-fluid-cursor" {
  const WebGLFluid: (canvas: HTMLCanvasElement, options?: Record<string, unknown>) => (() => void) | undefined;
  export default WebGLFluid;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isLowEndDevice(): boolean {
  if (typeof window === "undefined") return false;
  if (prefersReducedMotion()) return true;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };

  if (nav.connection?.saveData) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4) {
    return true;
  }
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) {
    return true;
  }
  if (window.innerWidth < 768) return true;

  return false;
}

export function shouldSkipHeavyMotion(): boolean {
  return prefersReducedMotion() || isLowEndDevice();
}

export function shouldUseSmoothScroll(): boolean {
  if (typeof window === "undefined") return false;
  if (isLowEndDevice()) return false;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  return finePointer && window.innerWidth >= 1024;
}

export function shouldLoadHeavy3D(): boolean {
  if (typeof window === "undefined") return false;
  if (isLowEndDevice()) return false;

  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (!finePointer || window.innerWidth < 1024) return false;

  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;

    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    if (debugInfo) {
      const renderer = String(
        gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || ""
      );
      if (
        /SwiftShader|llvmpipe|Software|Microsoft Basic Render/i.test(renderer)
      ) {
        return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

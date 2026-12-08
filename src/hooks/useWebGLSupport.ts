"use client";

import { useSyncExternalStore } from "react";

let cachedWebGLSupport: boolean | null = null;

function subscribe() {
  return () => {};
}

function getSnapshot() {
  if (typeof window === "undefined") return true;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    cachedWebGLSupport = Boolean(
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")
    );
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function getServerSnapshot() {
  return true;
}

/**
 * Detects whether the current browser environment can initialize a WebGL context.
 * Uses useSyncExternalStore with module-level caching to avoid exhausting WebGL contexts.
 */
export function useWebGLSupport(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

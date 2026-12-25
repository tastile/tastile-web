// Global jsdom polyfills for the unit/component suite.
//
// jsdom does not implement window.matchMedia or ResizeObserver, but
// Mantine (color-scheme effects, SegmentedControl indicator) and
// responsive-breakpoint hooks call them during render. Installing the
// stubs once here (via vitest setupFiles) keeps every jsdom test file
// independent of import order and worker reuse. Mirrors the guards in
// src/renderWithMantine.tsx; tests that stub matchMedia themselves
// override these defaults locally.
if (typeof window !== "undefined") {
  if (typeof window.matchMedia !== "function") {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });
  }
  if (typeof globalThis.ResizeObserver !== "function") {
    Object.defineProperty(globalThis, "ResizeObserver", {
      writable: true,
      value: class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    });
  }
}

import '@testing-library/jest-dom'

// Node.js v25 exposes a built-in `localStorage` global that shadows jsdom's
// functional implementation. Replace it with jsdom's internal storage so that
// setItem/getItem/clear/removeItem all work in tests.
if (typeof window !== 'undefined') {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsdomStorage = (window as any)._localStorage
  if (jsdomStorage && typeof jsdomStorage.setItem === 'function') {
    Object.defineProperty(globalThis, 'localStorage', {
      value: jsdomStorage,
      writable: true,
      configurable: true,
    })
  }
}

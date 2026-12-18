export interface RGB {
  r: number;
  g: number;
  b: number;
}

export function clampValue(value: number, min: number, max: number): number {
  if (min > max) return min;
  return Math.min(Math.max(value, min), max);
}

export function calculateGrowthPercentage(before: number, after: number): number {
  if (before <= 0) return 0;
  return Math.round(((after - before) / before) * 100);
}

export function formatFollowerCountPtBr(count: number): string {
  return Math.round(count)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function computeTilt(
  normalizedX: number,
  normalizedY: number,
  maxDegrees = 14
): { rotateX: number; rotateY: number } {
  const x = clampValue(normalizedX, -1, 1);
  const y = clampValue(normalizedY, -1, 1);
  return {
    rotateX: Number((-y * maxDegrees).toFixed(2)),
    rotateY: Number((x * maxDegrees).toFixed(2)),
  };
}

export function computeHorizontalScrollProgress(
  containerTop: number,
  scrollableDistance: number
): number {
  if (scrollableDistance <= 0) return 0;
  return clampValue(-containerTop / scrollableDistance, 0, 1);
}

export function computeScrollTimelineProgress(
  elementTop: number,
  elementHeight: number,
  viewportHeight: number
): number {
  if (elementHeight <= 0 || viewportHeight <= 0) return 0;
  const start = viewportHeight * 0.8;
  const total = elementHeight + viewportHeight * 0.25;
  return clampValue((start - elementTop) / total, 0, 1);
}

export function hexToRgb(hex: string): RGB {
  const cleaned = hex.replace('#', '');
  const value = cleaned.length === 3
    ? cleaned.split('').map((c) => c + c).join('')
    : cleaned;
  const num = parseInt(value, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function interpolateColor(fromHex: string, toHex: string, t: number): string {
  const progress = clampValue(t, 0, 1);
  const a = hexToRgb(fromHex);
  const b = hexToRgb(toHex);
  const r = Math.round(a.r + (b.r - a.r) * progress);
  const g = Math.round(a.g + (b.g - a.g) * progress);
  const bl = Math.round(a.b + (b.b - a.b) * progress);
  return `rgb(${r}, ${g}, ${bl})`;
}

export function computeBackgroundBlend(
  sectionTop: number,
  viewportHeight: number
): number {
  if (viewportHeight <= 0) return 0;
  const start = viewportHeight * 0.92;
  const end = viewportHeight * 0.28;
  return clampValue((start - sectionTop) / (start - end), 0, 1);
}

export function nextCatalogPage(current: number, totalPages: number): number {
  if (totalPages <= 1) return 0;
  return Math.min(current + 1, totalPages - 1);
}

export function prevCatalogPage(current: number, totalPages: number): number {
  if (totalPages <= 1) return 0;
  return Math.max(current - 1, 0);
}

export function computeMagneticOffset(
  cursorOffsetX: number,
  cursorOffsetY: number,
  strength = 0.28,
  maxPixels = 10
): { x: number; y: number } {
  return {
    x: Number(clampValue(cursorOffsetX * strength, -maxPixels, maxPixels).toFixed(2)),
    y: Number(clampValue(cursorOffsetY * strength, -maxPixels, maxPixels).toFixed(2)),
  };
}

export function buildWhatsAppUrl(phoneDigits: string, message?: string): string {
  const cleanPhone = phoneDigits.replace(/\D/g, '');
  if (!message) return `https://wa.me/${cleanPhone}`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

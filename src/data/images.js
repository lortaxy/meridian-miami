// Central image map. Each slot takes a URL; a null slot (or a failed load) falls back to an
// illustrated villa scene, so the page never shows a broken image.
// To add photography: paste a URL (or a path like "/images/villa.jpg" in /public) into any slot.
const unsplash = (id, w = 1800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=${w}`

// Both photos are free to use under the Unsplash License:
// A - Sanju Pandita, https://unsplash.com/photos/YBfU7TAS8sU
// B - Salman Saqib,  https://unsplash.com/photos/URD4NdWyd60
const A = unsplash('photo-1721222204126-e7042f2893b1')
const B = unsplash('photo-1706808849777-96e0d7be3bb7')

export const IMG = {
  hero: A,
  cta: B,
  brand: B,
  properties: { aqualuna: A, meridian: B, bayfront: null, palma: null },
  architecture: [A, B, null, null, null, null],
}

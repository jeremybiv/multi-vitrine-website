// Dimensions réelles d'une photo : une miniature étirée en plein écran rend l'aperçu inutilisable.
export const assezGrande = (p) => Math.max(p?.largeur ?? 0, p?.hauteur ?? 0) >= 1000 && Math.min(p?.largeur ?? 0, p?.hauteur ?? 0) >= 500;

// Lit les en-têtes PNG et JPEG. Format inconnu = null, la photo est alors écartée.
export function dimensions(b) {
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return { largeur: b.readUInt32BE(16), hauteur: b.readUInt32BE(20) };
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  for (let i = 2; i + 9 < b.length; ) {
    if (b[i] !== 0xff) return null;
    const m = b[i + 1];
    if (m === 0xff) { i++; continue; }
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { largeur: b.readUInt16BE(i + 7), hauteur: b.readUInt16BE(i + 5) };
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

export async function mesurer(url) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
    return r.ok ? dimensions(Buffer.from(await r.arrayBuffer())) : null;
  } catch {
    return null;
  }
}

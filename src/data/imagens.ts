// srcset das fotos de public/fotos (manifesto gerado por scripts/otimizar-fotos.py)
import manifesto from './imagens.json';

const fotos = manifesto as Record<string, { w: number; p?: string }>;

export function srcset(src?: string) {
  const f = src ? fotos[src] : undefined;
  if (!f?.p) return undefined;
  return `${f.p} 800w, ${src} ${f.w}w`;
}

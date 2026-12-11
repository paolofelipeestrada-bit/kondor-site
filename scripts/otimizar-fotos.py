"""Gera versões menores (-800.webp) das fotos de public/fotos e o manifesto
src/data/imagens.json, usado no srcset para o navegador baixar o tamanho certo.

Uso: python3 scripts/otimizar-fotos.py   (rodar depois de adicionar fotos novas)
"""
import json
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
PUBLICO = RAIZ / 'public'
MAX = 1600       # lado maior do original
MENOR = 800      # largura da versão pequena

manifesto = {}
for f in sorted((PUBLICO / 'fotos').rglob('*.webp')):
    if f.stem.endswith('-800'):
        continue
    im = Image.open(f)
    if max(im.size) > MAX:
        im.thumbnail((MAX, MAX), Image.LANCZOS)
        im.save(f, 'WEBP', quality=80, method=6)
    w = im.width
    url = '/' + f.relative_to(PUBLICO).as_posix()
    item = {'w': w}
    if w > MENOR + 100:
        p = f.with_name(f.stem + '-800.webp')
        pq = im.copy()
        pq.thumbnail((MENOR, 10_000), Image.LANCZOS)
        pq.save(p, 'WEBP', quality=76, method=6)
        item['p'] = '/' + p.relative_to(PUBLICO).as_posix()
    manifesto[url] = item

(RAIZ / 'src/data/imagens.json').write_text(json.dumps(manifesto, indent=1, ensure_ascii=False) + '\n')
print(len(manifesto), 'fotos,', sum('p' in v for v in manifesto.values()), 'com versão menor')

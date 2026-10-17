"""Mapa de tempos do corte 9:16 (60 s), reaproveitando trechos da voz.

Gera lib/tempos-9x16.js e audio/montagem-9x16.json. Os nomes das cenas verticais são 'v-cena-NN'.
"""
import json
from pathlib import Path
from tempos import carregar, achar, norm  # noqa: F401

RAIZ = Path(__file__).resolve().parent.parent
INICIO, ENTRE, FINAL, ANTECIPA = 0.3, 0.25, 0.8, 0.2

# Trechos de voz: (bloco, frase inicial ou '^', última frase dita no trecho ou '$')
TRECHOS = [
    ('B1', '^', '$'),
    ('B4', 'então pedi', 'passava sem fazer nada'),
    ('B5', 'o segredo', 'a cozinha vai até ele'),
    ('B8', 'aí a sugere', '$'),
]
# Cenas: (id, (trecho, frase de início ou '^'), {deixas})
CENAS = [
    ('v-cena-01', (0, '^'), {'minutos': (0, 'em poucos minutos'), 'licoes': (0, 'lições'), 'exercicios': (0, 'exercícios'), 'correcao': (0, 'correção automática')}),
    ('v-cena-03', (0, '35 exercícios'), {}),
    ('v-cena-09', (1, '^'), {'uma': (1, 'uma com o código'), 'outra': (1, 'outra com a solução')}),
    ('v-cena-10', (1, 'o resultado'), {'35': (1, 'em 35'), 'verificar': (1, 'o aluno clicava')}),
    ('v-cena-12', (2, '^'), {'navegador': (2, 'no navegador'), 'pyodide': (2, 'pyodide'), 'wasm': (2, 'webassembly'), 'entende': (2, 'qualquer navegador entende')}),
    ('v-cena-13', (2, 'pensa num'), {'emvez': (2, 'em vez de'), 'cozinha': (2, 'a cozinha vai')}),
    ('v-cena-21', (3, '^'), {'valida': (3, 'o professor valida')}),
    ('v-cena-22', (3, 'o link está'), {}),
]


def main():
    blocos = carregar()
    trechos, t = [], INICIO
    for bloco, ini, fim in TRECHOS:
        p = blocos[bloco]
        i0 = achar(p, ini)
        if fim == '$':
            i1 = len(p) - 1
        else:
            alvo = fim.split(); i1 = achar(p, fim) + len(alvo) - 1
        a = max(0.0, p[i0]['i'] - 0.08)
        b = p[i1]['f'] + 0.25 if i1 + 1 >= len(p) else min(p[i1]['f'] + 0.25, p[i1 + 1]['i'] - 0.02)
        trechos.append({'bloco': bloco, 'de': round(a, 3), 'ate': round(b, 3), 'inicio': round(t, 3)})
        t += b - a + ENTRE
    total = round((t - ENTRE + FINAL) * 30) / 30

    def deixa(k, frase):
        tr = trechos[k]; p = blocos[tr['bloco']]
        tb = tr['de'] + 0.08 if frase == '^' else p[achar(p, frase, tr['de'])]['i']
        return tr['inicio'] + tb - tr['de']

    q = lambda x: round(x * 30) / 30
    inicios = [0.0 if k == 0 else deixa(*c[1]) - ANTECIPA for k, c in enumerate(CENAS)]
    tempos = {}
    for k, (idc, _, internas) in enumerate(CENAS):
        ini = q(inicios[k]); fim = q(inicios[k + 1]) if k + 1 < len(CENAS) else total
        tempos[idc] = {'inicio': ini, 'dur': round(fim - ini, 3), 'deixas': {n: round(deixa(*d) - ini, 2) for n, d in internas.items()}}
    (RAIZ / 'lib' / 'tempos-9x16.js').write_text('// Gerado por tools/tempos_9x16.py. Não editar à mão.\n'
                                                 f'window.TEMPOS = {json.dumps(tempos, ensure_ascii=False, indent=1)};\n')
    (RAIZ / 'audio' / 'montagem-9x16.json').write_text(json.dumps({'total': total, 'trechos': trechos}, indent=1))
    for idc, v in tempos.items():
        print(f"{idc}  {v['inicio']:6.2f}  {v['dur']:5.2f}s  {v['deixas']}")
    print('total', total)


if __name__ == '__main__':
    main()

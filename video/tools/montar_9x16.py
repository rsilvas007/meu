"""Etapa 4: corte de 60 s em 9:16 -> final/python-na-pratica-9x16.mp4 (+ legendas-9x16.srt)

Pré-requisitos: tools/tempos_9x16.py e cenas verticais renderizadas:
  RENDER_W=1080 RENDER_H=1920 CENAS_DIR=cenas-9x16 RENDER_DIR=render-9x16 node tools/render.mjs
"""
import json
from pathlib import Path
import numpy as np
from montar import SR, decodificar, salvar_wav, normalizar, concatenar, final
from legendas import legendas_absolutas, escrever
from tempos_9x16 import CENAS

RAIZ = Path(__file__).resolve().parent.parent

if __name__ == '__main__':
    m = json.loads((RAIZ / 'audio' / 'montagem-9x16.json').read_text())
    faixa = np.zeros(int(round(m['total'] * SR)), np.float32)
    rampa = int(0.01 * SR)
    trechos_leg = []
    for tr in m['trechos']:
        s = decodificar(RAIZ / 'audio' / f"{tr['bloco']}.mp3")[int(tr['de'] * SR):int(tr['ate'] * SR)].copy()
        s[:rampa] *= np.linspace(0, 1, rampa); s[-rampa:] *= np.linspace(1, 0, rampa)   # sem estalos nos cortes
        p = int(round(tr['inicio'] * SR)); faixa[p:p + len(s)] += s[:len(faixa) - p]
        trechos_leg.append((tr['bloco'], tr['de'], tr['ate'], lambda t, tr=tr: tr['inicio'] + t - tr['de']))
    salvar_wav(RAIZ / 'audio' / 'voz-9x16.wav', faixa)
    normalizar(RAIZ / 'audio' / 'voz-9x16.wav', RAIZ / 'audio' / 'voz-9x16-14lufs.wav')
    # Legenda no terço de baixo (acima da margem de 96 px), fora da área do código
    cues = legendas_absolutas(trechos_leg)
    escrever(cues, RAIZ / 'final' / 'legendas-9x16.srt', RAIZ / 'final' / 'legendas-9x16.ass', 1080, 1920, 64, 360)
    concatenar([c[0] for c in CENAS], RAIZ / 'render-9x16', RAIZ / 'final' / '_cenas-9x16.mp4')
    final(RAIZ / 'final' / '_cenas-9x16.mp4', RAIZ / 'audio' / 'voz-9x16-14lufs.wav', RAIZ / 'final' / 'legendas-9x16.ass',
          RAIZ / 'final' / 'python-na-pratica-9x16.mp4')
    (RAIZ / 'final' / '_cenas-9x16.mp4').unlink()
    print('ok', m['total'], len(cues), 'legendas')

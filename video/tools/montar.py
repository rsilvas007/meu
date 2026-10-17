"""Etapa 3: voz com respiros + cenas + legendas queimadas -> final/python-na-pratica-16x9.mp4

Pré-requisitos: tools/tempos.py, cenas renderizadas (tools/render.mjs) e tools/legendas.py.
"""
import json, re, subprocess
from pathlib import Path
import numpy as np

RAIZ = Path(__file__).resolve().parent.parent
SR = 48000


def ff(*args, **kw):
    return subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', *map(str, args)], check=True, **kw)


def decodificar(arquivo):
    bruto = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(arquivo), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                           check=True, capture_output=True).stdout
    return np.frombuffer(bruto, np.float32)


def salvar_wav(arquivo, sinal):
    ff('-f', 'f32le', '-ar', SR, '-ac', 1, '-i', '-', '-ac', 2, '-c:a', 'pcm_s16le', arquivo, input=sinal.astype(np.float32).tobytes())


def normalizar(entrada, saida, alvo=-14.0):
    """loudnorm em duas passadas (EBU R128) para -14 LUFS, pico -1,5 dBTP."""
    filtro = f'loudnorm=I={alvo}:TP=-1.5:LRA=11'
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(entrada), '-af', filtro + ':print_format=json', '-f', 'null', '-'],
                       capture_output=True, text=True)
    m = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', r.stderr).group(0))
    ff('-i', entrada, '-af', f"{filtro}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
       f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true", '-ar', SR, '-c:a', 'pcm_s16le', saida)


def voz_16x9():
    m = json.loads((RAIZ / 'audio' / 'montagem.json').read_text())
    faixa = np.zeros(int(round(m['total'] * SR)) + SR, np.float32)
    for blk in m['blocos']:
        sinal = decodificar(RAIZ / 'audio' / f"{blk['bloco']}.mp3")
        pos, cursor = int(round(blk['inicio'] * SR)), 0
        for p in blk['pausas']:                    # copia até a pausa e pula o respiro
            corte = min(int(round(p['em'] * SR)), len(sinal))
            faixa[pos:pos + corte - cursor] += sinal[cursor:corte]
            pos += corte - cursor + int(round(p['seg'] * SR)); cursor = corte
        faixa[pos:pos + len(sinal) - cursor] += sinal[cursor:]
    faixa = faixa[:int(round(m['total'] * SR))]
    salvar_wav(RAIZ / 'audio' / 'voz.wav', faixa)
    return m['total']


def concatenar(cenas, pasta, saida):
    lista = RAIZ / 'final' / '_lista.txt'
    lista.write_text(''.join(f"file '{pasta / (c + '.mp4')}'\n" for c in cenas))
    ff('-f', 'concat', '-safe', 0, '-i', lista, '-c', 'copy', saida)
    lista.unlink()


def final(video, voz, ass, saida):
    ff('-i', video, '-i', voz, '-map', '0:v', '-map', '1:a',
       '-vf', f"ass={ass}:fontsdir={RAIZ / 'fonts'}",
       '-c:v', 'libx264', '-preset', 'slow', '-crf', 18, '-pix_fmt', 'yuv420p', '-r', 30,
       '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', saida)


if __name__ == '__main__':
    (RAIZ / 'final').mkdir(exist_ok=True)
    total = voz_16x9()
    normalizar(RAIZ / 'audio' / 'voz.wav', RAIZ / 'audio' / 'voz-14lufs.wav')
    cenas = [f'cena-{i:02}' for i in range(1, 23)]
    concatenar(cenas, RAIZ / 'render', RAIZ / 'final' / '_cenas.mp4')
    final(RAIZ / 'final' / '_cenas.mp4', RAIZ / 'audio' / 'voz-14lufs.wav', RAIZ / 'final' / 'legendas-16x9.ass',
          RAIZ / 'final' / 'python-na-pratica-16x9.mp4')
    (RAIZ / 'final' / '_cenas.mp4').unlink()
    print('ok', total)

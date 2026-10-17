"""Legendas a partir do roteiro (grafia certa) com os tempos das palavras do faster-whisper.

Uso: python3 tools/legendas.py            -> final/legendas.srt e final/legendas-16x9.ass
     (as funções são reaproveitadas pelo corte 9:16)
"""
import difflib, json, re, unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
MAX_LINHA, MAX_LINHAS = 38, 2


def norm(s):
    return re.sub(r'[^\w]', '', unicodedata.normalize('NFC', s.lower()))


def roteiro():
    """{'B1': 'texto…', …} lido de audio/roteiro-voz.md"""
    blocos, atual = {}, None
    for linha in (RAIZ / 'audio' / 'roteiro-voz.md').read_text().splitlines():
        m = re.match(r'## (B\d)', linha)
        if m:
            atual = m.group(1); blocos[atual] = ''
        elif atual and linha.strip():
            blocos[atual] += ' ' + linha.strip()
    return {b: t.strip() for b, t in blocos.items()}


def palavras_com_tempo(bloco, texto):
    """Palavras do roteiro com (início, fim) no tempo do bloco, alinhadas às do Whisper."""
    ws = [w for w in json.loads((RAIZ / 'audio' / f'{bloco}.json').read_text())['palavras'] if norm(w['p'])]
    rot = texto.split()
    a, b = [norm(p) for p in rot], [norm(w['p']) for w in ws]
    tempos = [None] * len(rot)
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == 'equal':
            for k in range(i2 - i1):
                tempos[i1 + k] = (ws[j1 + k]['i'], ws[j1 + k]['f'])
        elif op == 'replace':
            # ex.: "trinta e cinco" x "35": divide o tempo das palavras do Whisper entre as do roteiro
            ini, fim = ws[j1]['i'], ws[j2 - 1]['f']
            passo = (fim - ini) / (i2 - i1)
            for k in range(i2 - i1):
                tempos[i1 + k] = (ini + passo * k, ini + passo * (k + 1))
    # Palavras do roteiro que o Whisper não ouviu: encaixa entre os vizinhos
    for i, t in enumerate(tempos):
        if t is None:
            ant = tempos[i - 1][1] if i and tempos[i - 1] else 0.0
            prox = next((tempos[j][0] for j in range(i + 1, len(rot)) if tempos[j]), ant + 0.3)
            tempos[i] = (ant, min(prox, ant + 0.3))
    return list(zip(rot, tempos))


def quebrar(texto):
    """Quebra em até 2 linhas de 38 caracteres, o mais equilibrado possível. None se não couber."""
    if len(texto) <= MAX_LINHA:
        return [texto]
    ps = texto.split()
    melhor = None
    for k in range(1, len(ps)):
        l1, l2 = ' '.join(ps[:k]), ' '.join(ps[k:])
        if len(l1) <= MAX_LINHA and len(l2) <= MAX_LINHA:
            nota = abs(len(l1) - len(l2))
            if melhor is None or nota < melhor[0]:
                melhor = (nota, [l1, l2])
    return melhor[1] if melhor else None


def deixas(palavras):
    """Agrupa palavras em legendas: corta no fim de frase, em vírgula quando já está longa, ou quando não cabe."""
    cues, atual = [], []
    for i, (p, t) in enumerate(palavras):
        if atual and quebrar(' '.join(x for x, _ in atual + [(p, t)])) is None:
            cues.append(atual); atual = []
        atual.append((p, t))
        txt = ' '.join(x for x, _ in atual)
        if re.search(r'[.!?]$', p) or (re.search(r'[,:]$', p) and len(txt) > 30):
            cues.append(atual); atual = []
    if atual:
        cues.append(atual)
    return [(c[0][1][0], c[-1][1][1], quebrar(' '.join(x for x, _ in c))) for c in cues]


def legendas_absolutas(trechos):
    """trechos: [(bloco, t_ini_bloco, t_fim_bloco, deslocamento(t)->t_video)] -> [(ini, fim, linhas)]"""
    rot = roteiro()
    saida = []
    for bloco, ti, tf, mapa in trechos:
        pal = [(p, t) for p, t in palavras_com_tempo(bloco, rot[bloco]) if t[0] >= ti - 0.05 and t[1] <= tf + 0.3]
        for ini, fim, linhas in deixas(pal):
            saida.append([mapa(ini), mapa(fim) + 0.25, linhas])
    saida.sort(key=lambda c: c[0])
    for a, b in zip(saida, saida[1:]):           # sem sobreposição
        a[1] = min(a[1], b[0] - 0.03)
    for c in saida:                              # duração mínima
        c[1] = max(c[1], c[0] + 0.8)
    return saida


def ts_srt(t):
    ms = int(round(t * 1000)); return f'{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}'


def ts_ass(t):
    cs = int(round(t * 100)); return f'{cs // 360000}:{cs // 6000 % 60:02}:{cs // 100 % 60:02}.{cs % 100:02}'


def escrever(cues, srt, ass, largura, altura, tamanho, margem_v):
    srt.write_text('\n'.join(f'{i}\n{ts_srt(a)} --> {ts_srt(b)}\n' + '\n'.join(l) + '\n' for i, (a, b, l) in enumerate(cues, 1)))
    cab = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {largura}
PlayResY: {altura}
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Legenda,Archivo Legenda,{tamanho},&H00FFFFFF,&H00FFFFFF,&H0024140B,&H00000000,0,0,0,0,100,100,1,0,1,{max(3, round(tamanho / 20))},1,2,96,96,{margem_v},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ass.write_text(cab + ''.join(f'Dialogue: 0,{ts_ass(a)},{ts_ass(b)},Legenda,,0,0,0,,' + r'\N'.join(l) + '\n' for a, b, l in cues))


if __name__ == '__main__':
    m = json.loads((RAIZ / 'audio' / 'montagem.json').read_text())
    trechos = []
    for blk in m['blocos']:
        def mapa(t, blk=blk):
            return blk['inicio'] + t + sum(p['seg'] for p in blk['pausas'] if p['em'] <= t)
        trechos.append((blk['bloco'], 0, 999, mapa))
    cues = legendas_absolutas(trechos)
    (RAIZ / 'final').mkdir(exist_ok=True)
    escrever(cues, RAIZ / 'final' / 'legendas.srt', RAIZ / 'final' / 'legendas-16x9.ass', 1920, 1080, 54, 34)
    print(len(cues), 'legendas')

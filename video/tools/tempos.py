"""Mapa de tempos do vídeo 16:9, a partir dos timestamps do faster-whisper.

Lê audio/B1.json … B8.json e gera:
  - lib/tempos.js        -> window.TEMPOS['cena-NN'] = { dur, deixas: { nome: segundos desde o início da cena } }
  - audio/montagem.json  -> onde cada bloco de voz entra no vídeo e as pausas (respiros) inseridas
Rode de novo sempre que um áudio mudar e renderize as cenas outra vez.
"""
import json, re, unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
INICIO = 0.4        # silêncio antes da primeira fala
ENTRE_BLOCOS = 0.9  # pausa entre blocos
FINAL = 2.5         # imagem parada depois da última fala
ANTECIPA = 0.2      # o corte da cena acontece um pouco antes da deixa

# Respiros sem voz: (bloco, frase antes da qual entra a pausa, segundos). 'FIM' = depois da última palavra do bloco.
RESPIROS = [
    ('B4', 'o resultado', 1.2),        # cena 9: colunas código inicial -> solução
    ('B4', 'e não parou aí', 1.5),     # cena 10: cascata até a linha Total
    ('B4', 'e o dia da semana', 1.5),  # cena 11: a vírgula desloca as colunas
    ('B4', 'FIM', 1.0),                # cena 11: planilha corrigida
    ('B5', 'e cada execução', 1.2),    # cena 15: quadro "Quase lá"
    ('B5', 'FIM', 1.5),                # cena 15: check verde
]

# Cenas: (id, deixa de início, {deixas internas}). Deixa = (bloco, frase como o Whisper transcreveu).
CENAS = [
    ('cena-01', ('B1', '^'), {}),
    ('cena-02', ('B1', 'em poucos minutos'), {'licoes': ('B1', 'lições'), 'exercicios': ('B1', 'exercícios'), 'correcao': ('B1', 'correção automática')}),
    ('cena-03', ('B1', '35 exercícios passavam'), {}),
    ('cena-04', ('B2', '^'), {'python': ('B2', 'praticasse python')}),
    ('cena-05', ('B2', 'o caixa de um'), {'rh': ('B2', 'a planilha'), 'filiais': ('B2', 'o relatório'), 'instalar': ('B2', 'e sem instalar')}),
    ('cena-06', ('B3', '^'), {'especifico': ('B3', 'e prompt bom'), 'tecnologias': ('B3', 'quais tecnologias'), 'niveis': ('B3', 'pedi oito níveis'),
                              'github': ('B3', 'github pages'), 'importante': ('B3', 'e o mais importante')}),
    ('cena-07', ('B3', 'pedi para construir'), {'quanto': ('B3', 'quanto mais claro')}),
    ('cena-08', ('B4', '^'), {'confio': ('B4', 'só que eu')}),
    ('cena-09', ('B4', 'então pedi'), {'uma': ('B4', 'uma com o código'), 'outra': ('B4', 'outra com a solução')}),
    ('cena-10', ('B4', 'o resultado'), {'35': ('B4', 'em 35'), 'verificar': ('B4', 'o aluno clicava'), 'parou': ('B4', 'e não parou aí')}),
    ('cena-11', ('B4', 'a planilha de funcionários'), {'virgula': ('B4', '1 vírgula'), 'dia': ('B4', 'e o dia da semana'),
                                                       'nada': ('B4', 'nada disso'), 'testando': ('B4', 'só aparece testando')}),
    ('cena-12', ('B5', '^'), {'segredo': ('B5', 'o segredo'), 'navegador': ('B5', 'no navegador'), 'pyodide': ('B5', 'pyodide'), 'proprio': ('B5', 'ele é o próprio'),
                              'wasm': ('B5', 'webassembly'), 'entende': ('B5', 'qualquer navegador entende')}),
    ('cena-13', ('B5', 'pensa num'), {'emvez': ('B5', 'em vez de'), 'cozinha': ('B5', 'a cozinha vai'), 'chega': ('B5', 'o python chega')}),
    ('cena-14', ('B5', 'o conteúdo fica'), {'quatro': ('B5', 'quatro partes'), 'inicial': ('B5', 'o código inicial'), 'dicas': ('B5', 'as dicas'),
                                            'solucao': ('B5', 'a solução e'), 'teste': ('B5', 'e um teste')}),
    ('cena-15', ('B5', 'o teste é python'), {'exemplo': ('B5', 'por exemplo'), 'avisa': ('B5', 'ele avisa'), 'zero': ('B5', 'e cada execução')}),
    ('cena-16', ('B6', '^'), {'analogias': ('B6', 'eu pedi analogias'), 'variavel': ('B6', 'variável é o pote'), 'despeja': ('B6', 'se você despeja'), 'some': ('B6', 'o açúcar some')}),
    ('cena-17', ('B6', 'cada lição ganhou'), {'pode': ('B6', 'pode e não'), 'naopode': ('B6', 'não pode'), 'erra': ('B6', 'quando o aluno erra')}),
    ('cena-18', ('B6', 'aparece um exemplo'), {'acerta': ('B6', 'e quando ele acerta'), 'visual': ('B6', 'no visual'),
                                                'trilha': ('B6', 'a trilha virou'), 'estacao': ('B6', 'uma estação')}),
    ('cena-19', ('B7', '^'), {'subi': ('B7', 'subi no github'), 'pronto': ('B7', 'pronto')}),
    ('cena-20', ('B7', 'um link que'), {'celular': ('B7', 'no celular'), 'sem': ('B7', 'sem servidor'), 'oito': ('B7', 'são oito'), 'cem': ('B7', 'níveis e sem'), 'solucao': ('B7', 'a solução passa')}),
    ('cena-21', ('B8', '^'), {'semanas': ('B8', 'semanas'), 'horas': ('B8', 'algumas horas'), 'teste': ('B8', 'foi o teste'), 'sugere': ('B8', 'aí a sugere'), 'valida': ('B8', 'o professor valida')}),
    ('cena-22', ('B8', 'o link está'), {'abre': ('B8', 'abre faz')}),
]


def norm(s):
    return re.sub(r'[^\w]', '', unicodedata.normalize('NFC', s.lower()))


def carregar():
    blocos = {}
    for n in range(1, 9):
        b = f'B{n}'
        d = json.loads((RAIZ / 'audio' / f'{b}.json').read_text())
        blocos[b] = [dict(w, n=norm(w['p'])) for w in d['palavras'] if norm(w['p'])]
    return blocos


def achar(palavras, frase, depois=0.0):
    """Índice da primeira palavra da frase (procura a partir do tempo `depois`)."""
    if frase == '^':
        return 0
    alvo = [norm(x) for x in frase.split()]
    for i in range(len(palavras) - len(alvo) + 1):
        if palavras[i]['i'] >= depois and all(palavras[i + k]['n'] == alvo[k] for k in range(len(alvo))):
            return i
    raise SystemExit(f'Deixa não encontrada: "{frase}"')


def main():
    blocos = carregar()
    duracoes = {b: float(json.loads((RAIZ / 'audio' / f'{b}.json').read_text()).get('duracao', 0)) for b in blocos}
    import subprocess
    for b in blocos:
        duracoes[b] = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0',
                                                     str(RAIZ / 'audio' / f'{b}.mp3')]).decode())

    # Pausas inseridas: posição no tempo do bloco
    pausas = {b: [] for b in blocos}
    for b, frase, seg in RESPIROS:
        p = blocos[b]
        if frase == 'FIM':
            pausas[b].append((duracoes[b], seg))
        else:
            i = achar(p, frase)
            pausas[b].append(((p[i - 1]['f'] + p[i]['i']) / 2, seg))

    # Onde cada bloco começa no vídeo
    montagem, t = [], INICIO
    for b in blocos:
        extra = sum(s for _, s in pausas[b])
        montagem.append({'bloco': b, 'inicio': round(t, 3), 'duracao': round(duracoes[b], 3),
                         'pausas': [{'em': round(pos, 3), 'seg': s} for pos, s in sorted(pausas[b])]})
        t += duracoes[b] + extra + ENTRE_BLOCOS
    total = t - ENTRE_BLOCOS + FINAL
    inicio_bloco = {m['bloco']: m['inicio'] for m in montagem}

    def absoluto(bloco, tb):
        return inicio_bloco[bloco] + tb + sum(s for pos, s in pausas[bloco] if pos <= tb)

    def deixa(bloco, frase):
        p = blocos[bloco]
        return absoluto(bloco, p[achar(p, frase)]['i'])

    inicios = []
    for idc, (b, frase), _ in CENAS:
        inicios.append(0.0 if idc == 'cena-01' else deixa(b, frase) - ANTECIPA)
    # Cada cena vai até o início da próxima; corta em quadros inteiros (30 fps)
    q = lambda x: round(x * 30) / 30
    tempos = {}
    for k, (idc, _, internas) in enumerate(CENAS):
        ini = q(inicios[k])
        fim = q(inicios[k + 1]) if k + 1 < len(CENAS) else q(total)
        tempos[idc] = {'inicio': round(ini, 3), 'dur': round(fim - ini, 3),
                       'deixas': {nome: round(deixa(*d) - ini, 2) for nome, d in internas.items()}}

    (RAIZ / 'lib' / 'tempos.js').write_text(
        '// Gerado por tools/tempos.py a partir do áudio real. Não editar à mão.\n'
        f'window.TEMPOS = {json.dumps(tempos, ensure_ascii=False, indent=1)};\n')
    (RAIZ / 'audio' / 'montagem.json').write_text(json.dumps({'total': round(q(total), 3), 'blocos': montagem}, indent=1))
    for idc, v in tempos.items():
        print(f"{idc}  {v['inicio']:7.2f}  {v['dur']:6.2f}s  {v['deixas']}")
    print(f'total {q(total):.2f}s')


if __name__ == '__main__':
    main()

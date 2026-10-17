"""Transcreve os blocos de voz com faster-whisper e salva palavras com timestamps.
Uso: python3 video/tools/transcrever.py B4 B5 ...  -> video/audio/Bn.json"""
import json, subprocess, sys
import numpy as np
from pathlib import Path
from faster_whisper import WhisperModel

pasta = Path(__file__).resolve().parent.parent / 'audio'

def pcm16k(arquivo):
    # Decodifica com o FFmpeg do sistema (o PyAV instalado é incompatível com esta versão do faster-whisper)
    bruto = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(arquivo), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'],
                           check=True, capture_output=True).stdout
    return np.frombuffer(bruto, np.float32)

modelo = WhisperModel('small', device='cpu', compute_type='int8')
for bloco in sys.argv[1:]:
    segs, _ = modelo.transcribe(pcm16k(pasta / f'{bloco}.mp3'), language='pt', word_timestamps=True, vad_filter=False)
    palavras, texto = [], []
    for s in segs:
        texto.append(s.text.strip())
        palavras += [{'p': w.word.strip(), 'i': round(w.start, 2), 'f': round(w.end, 2)} for w in s.words]
    (pasta / f'{bloco}.json').write_text(json.dumps({'texto': ' '.join(texto), 'palavras': palavras}, ensure_ascii=False, indent=1))
    print(bloco, ' '.join(texto))

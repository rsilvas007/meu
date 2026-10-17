# Vídeo: Como criei o Python na Prática com IA

Cenas em HTML + GSAP capturadas quadro a quadro com Playwright e montadas com FFmpeg
(caminho alternativo do brief, porque o HyperFrames não estava disponível).

## Entregas
- `final/python-na-pratica-16x9.mp4`: 1920×1080, 30 fps, 4:12, voz a −14 LUFS, legendas queimadas
- `final/python-na-pratica-9x16.mp4`: 1080×1920, 30 fps, 62,7 s, legenda no terço de baixo
- `final/legendas.srt` (16:9) e `final/legendas-9x16.srt`

## Como refazer
```bash
pip install faster-whisper fonttools brotli       # rede precisa liberar huggingface.co
python3 video/tools/transcrever.py B1 B2 B3 B4 B5 B6 B7 B8   # se algum áudio mudar
python3 video/tools/tempos.py                      # tempos das cenas a partir do áudio real
node video/tools/render.mjs                        # 22 cenas -> video/render/
python3 video/tools/legendas.py && python3 video/tools/montar.py
python3 video/tools/tempos_9x16.py
RENDER_W=1080 RENDER_H=1920 CENAS_DIR=cenas-9x16 RENDER_DIR=render-9x16 node video/tools/render.mjs
python3 video/tools/montar_9x16.py
```
Prévia de uma cena no navegador: abrir `video/cenas/cena-NN.html` (toca em loop).

## Organização
- `cenas/`, `cenas-9x16/`: uma página por cena; deixas da voz vêm de `lib/tempos.js` / `lib/tempos-9x16.js`
- `lib/`: identidade visual (`base.css`), infraestrutura de animação (`cena.js`), GSAP
- `audio/`: voz B1–B8 (ElevenLabs), roteiro, transcrições com tempo por palavra, montagem
- `tools/tempos.py`: respiros sem voz (cenas 9, 10, 11 e 15) e mapa das deixas
- Cena 19 é uma demonstração animada do upload (identificada como "DEMONSTRAÇÃO"), não uma gravação.

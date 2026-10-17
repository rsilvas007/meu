# Vídeo: Como criei o Python na Prática com IA

Instruções para o Claude Code montar o vídeo completo. Leia este arquivo inteiro antes de começar. Os mesmos dados estão em `cenas.json` (use o JSON no código, este arquivo para entender).

## 1. O que entregar

1. `video/cenas/cena-01.html` … `cena-22.html`: uma página por cena, 1920×1080, animada com GSAP, cada uma com duração exata da tabela.
2. `video/render/`: cada cena renderizada em MP4 (30 fps), sem áudio.
3. `video/audio/B1.mp3` … `B8.mp3`: a voz (gerada pelo professor no ElevenLabs, ver seção 4).
4. `video/final/python-na-pratica-16x9.mp4`: cenas + voz + legendas queimadas.
5. `video/final/python-na-pratica-9x16.mp4`: corte de 60 s (seção 7).
6. `video/final/legendas.srt`.

Trabalhe em etapas e pare para o professor aprovar:
- **Etapa 1:** cenas 1 a 5 em HTML + render de teste. Mostrar e esperar aprovação do estilo.
- **Etapa 2:** cenas 6 a 22.
- **Etapa 3:** montagem com áudio, sincronia e legendas.
- **Etapa 4:** corte 9:16.

Não faça commit, push nem publicação sem o professor pedir.

## 2. Ferramentas

Use o Estúdio de Vídeos Educativos do professor: HyperFrames para as cenas (siga as convenções do repositório do estúdio; se não encontrar, pergunte antes de inventar), GSAP para animação, faster-whisper para legendas e FFmpeg para montagem.

Se o HyperFrames não estiver disponível nesta máquina, use o caminho alternativo e avise: cada cena como HTML + GSAP com a timeline pausada, capturada quadro a quadro com Playwright (avançando `timeline.seek(t)` a cada 1/30 s) e juntada com FFmpeg.

Não use geração paga de vídeo por IA.

## 3. Identidade visual (igual à plataforma)

| Token | Valor | Uso |
| --- | --- | --- |
| Fundo escuro | #0B1424 | Cenas de código e terminal |
| Fundo claro | #EEF1F5 | Cenas de diagrama e texto |
| Superfície | #FFFFFF / #111D33 | Cartões (claro / escuro) |
| Texto | #13203A / #E8EDF5 | Claro / escuro |
| Azul institucional | #0A4DA2 (escuro: #5E9BFF) | Destaques, setas, trilha |
| Vermelho de sinal | #D21F2A | Só erro e o "35" |
| Verde | #127A43 | Acerto, check |
| Amarelo marca-texto | #FBE7A1 | Palavras-chave no prompt |

- Títulos e textos: **Archivo** (Google Fonts), peso 700–800, largura expandida (font-stretch 112–125%) nos títulos.
- Código: **JetBrains Mono**, mínimo 28 px no 16:9 e 34 px no 9:16; no máximo 12 linhas por tela (7 no 9:16).
- Margem de segurança: 96 px nas bordas.
- Sem emojis, sem gradientes decorativos, sem logos de empresas de IA. A plataforma é de um professor do SENAI: visual institucional e limpo.
- Movimento: entradas curtas (0,3–0,5 s, ease "power2.out"); nada se move sem motivo. **Regra do vídeo: nenhuma tela aparece pronta**; código é digitado, listas entram item a item, resultados aparecem quando a voz fala deles.
- Digitação: cerca de 35 caracteres por segundo, com cursor piscando; acelere em blocos longos para caber no tempo da cena.

## 4. Voz

Gerada pelo professor no ElevenLabs com a voz clonada dele, um arquivo por bloco (B1 a B8). Antes de gerar, apagar o que está entre colchetes (é só guia de pronúncia). As barras ( / ) são pausas curtas; troque por vírgula ou ponto ao colar.

Depois de receber os áudios: medir a duração real de cada bloco e **ajustar os tempos das cenas proporcionalmente dentro do bloco**, mantendo as deixas da voz alinhadas (use os timestamps do faster-whisper para achar cada deixa).

| Bloco | Título | Tempo | Texto |
| --- | --- | --- | --- |
| B1 | Gancho | 0:00–0:20 | Eu pedi para uma inteligência artificial criar uma plataforma inteira de Python para os meus alunos. / Em poucos minutos, ela entregou tudo: lições, exercícios, correção automática. / Parecia perfeito. / Até eu testar. / Trinta e cinco exercícios passavam sem o aluno escrever uma linha de código. |
| B2 | A ideia | 0:20–0:50 | Eu sou professor no SENAI, e o meu desafio é sempre o mesmo: o aluno chega sem nunca ter programado. / Eu queria um lugar onde ele praticasse Python com problemas de verdade. / O caixa de um mercadinho. / A planilha bagunçada do RH. / O relatório de uma empresa com filiais em três países. / E sem instalar nada, porque computador de laboratório é bloqueado. |
| B3 | O prompt | 0:50–1:40 | O primeiro passo foi escrever um bom prompt. / E prompt bom é prompt específico. / Eu disse quem é o aluno, qual é o objetivo e quais tecnologias usar. / Pedi oito níveis, cada um com um projeto real. / Pedi que cada lição tivesse explicação curta, exemplo, erro comum e exercícios. / Pedi correção automática, progresso salvo e que tudo rodasse no GitHub Pages, de graça. / E o mais importante: pedi para construir em etapas, me mostrando cada parte antes de seguir. / Quanto mais claro o pedido, menos a IA inventa. |
| B4 | O teste que mudou tudo | 1:40–2:50 | A primeira versão ficou bonita. / Só que eu não confio em código que eu não testei. / Então pedi para a IA rodar cada um dos exercícios duas vezes: / uma com o código que o aluno recebe, e outra com a solução. / O resultado: em trinta e cinco exercícios, o código inicial já vinha com a resposta. / O aluno clicava em verificar e passava sem fazer nada. / E não parou aí. / A planilha de funcionários tinha as colunas deslocadas por causa de uma vírgula. / E o dia da semana estava errado em todas as trezentas e dez vendas. / Nada disso aparece olhando a tela. / Só aparece testando. |
| B5 | Como funciona por dentro | 2:50–4:10 | Agora, por dentro. / O segredo para rodar Python no navegador se chama Pyodide [pai-ó-daid]. / É o próprio Python convertido para WebAssembly [uéb-ássembli], um formato que o navegador entende. / É como um food truck: / em vez de o aluno ir até a cozinha, a cozinha vai até ele. / O conteúdo fica separado do código, em arquivos de texto. / Cada exercício tem o código inicial, as dicas, a solução e um teste. / O teste é Python puro, com assert [a-sért]: / se o total não for oitenta e sete e quarenta e nove, ele avisa o aluno o que conferir. / E cada execução começa do zero, para uma resposta antiga não fazer o exercício passar por engano. |
| B6 | Didática e visual | 4:10–5:10 | Depois veio a parte que faz o aluno aprender de verdade. / Eu pedi analogias do dia a dia, do jeito que brasileiro entende. / Variável é o pote de mantimento com etiqueta: / se você despeja sal no pote do açúcar, o açúcar some. / Cada lição ganhou um quadro de pode e não pode. / Quando o aluno erra, aparece um exemplo parecido, que não entrega a resposta. / E quando ele acerta do jeito mais difícil, a plataforma mostra uma solução de referência para comparar. / No visual, tirei a cara de site gerado por IA: / a trilha virou uma linha de produção, com uma estação para cada nível. |
| B7 | No ar | 5:10–6:00 | Para publicar, juntei tudo em um arquivo só. / Subi no GitHub, ativei o GitHub Pages, e pronto: / um link que qualquer aluno abre no computador ou no celular. / Sem servidor, sem mensalidade, sem instalar nada. / São oito níveis e cem atividades, todas conferidas automaticamente: / a solução passa, e o código inicial não passa sozinho. |
| B8 | A lição | 6:00–6:40 | A inteligência artificial acelerou semanas de trabalho para algumas horas. / Mas quem garantiu a qualidade foi o teste. / A IA sugere. / O professor valida. / O link está na descrição. / Abre, faz o primeiro exercício e me conta até qual nível você chegou. |

## 5. Cenas

Cada cena começa na **deixa da voz** indicada. Os arquivos citados estão em `assets/`.

| Cena | Tempo | Bloco | Deixa da voz | O que aparece | Como é preenchida | Assets |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0:00–0:06 | B1 | Eu pedi para uma inteligência artificial… | Caixa de chat vazia, estilo neutro (sem logo de nenhuma empresa) | O prompt é digitado letra por letra; cursor piscando no fim | codigos/C1-prompt.txt |
| 2 | 0:06–0:12 | B1 | Em poucos minutos, ela entregou tudo | Árvore de arquivos do projeto: index.html, css/, js/, content/nivel-0.json … nivel-7.json, data/*.csv | Pastas e arquivos surgem um a um, de cima para baixo (stagger 0,08 s) | — |
| 3 | 0:12–0:20 | B1 | Trinta e cinco exercícios passavam… | Contador gigante centralizado sobre fundo escuro | Número sobe de 0 a 35 em 1,5 s; ao chegar em 35 fica vermelho (#D21F2A) e treme uma vez | — |
| 4 | 0:20–0:35 | B2 | Eu sou professor no SENAI… | Ilustração plana de laboratório de informática (bancadas, monitores). Sem marca, sem pessoas reconhecíveis | Zoom lento de 100% para 108% | — |
| 5 | 0:35–0:50 | B2 | O caixa de um mercadinho… | Três cartões: Mercadinho de bairro / Escritório / Multinacional, com ícone de traço simples | Cada cartão entra (sobe 20 px + fade) exatamente quando a voz o cita | — |
| 6 | 0:50–1:10 | B3 | E prompt bom é prompt específico | Editor escuro com o prompt C1 | Linhas digitadas; '8 níveis', 'Pyodide', 'GitHub Pages' e 'em etapas' ganham marca-texto amarelo quando a voz fala | codigos/C1-prompt.txt |
| 7 | 1:10–1:40 | B3 | Pedi para construir em etapas… | Checklist com 4 itens: Base + Nível 0 / Níveis 1 a 3 / Níveis 4 a 7 / Revisão e publicação | Cada item recebe um check desenhado (traço de 0,4 s) | — |
| 8 | 1:40–1:55 | B4 | A primeira versão ficou bonita | Print da trilha | Print entra com leve zoom; uma linha azul percorre a trilha de cima para baixo | prints/01-trilha.png |
| 9 | 1:55–2:15 | B4 | Então pedi para a IA rodar cada um dos exercícios duas vezes | Terminal escuro com o comando do C2 | Comando digitado; depois aparece 'código inicial → solução' em duas colunas | codigos/C2-teste-erros.txt |
| 10 | 2:15–2:30 | B4 | O resultado: em trinta e cinco exercícios… | Mesmo terminal | Linhas JA_VEM_RESOLVIDO aparecem em vermelho em cascata rápida até encher a tela; termina na linha 'Total' | codigos/C2-teste-erros.txt |
| 11 | 2:30–2:50 | B4 | A planilha de funcionários tinha as colunas deslocadas… | CSV do C3 mostrado como planilha (grade com cabeçalho) | A vírgula de 5.800,00 pisca em vermelho; o '00' escorrega para a coluna data_admissao e as colunas da direita deslizam uma casa. Depois corta para C3b, com as aspas, e tudo volta ao lugar | codigos/C3-planilha-quebrada.csv, codigos/C3b-planilha-corrigida.csv |
| 12 | 2:50–3:10 | B5 | O segredo para rodar Python no navegador se chama Pyodide | Diagrama de 3 caixas: Navegador → WebAssembly → Python (Pyodide) | Caixas aparecem da esquerda para a direita; setas desenhadas entre elas | — |
| 13 | 3:10–3:25 | B5 | É como um food truck… | Food truck em ilustração de traço + notebook | Food truck entra pela esquerda e para ao lado do notebook; tela do notebook acende | — |
| 14 | 3:25–3:45 | B5 | Cada exercício tem o código inicial, as dicas… | JSON do C4 | Cada campo é digitado e recebe etiqueta lateral: 'o que o aluno recebe', 'ajuda em etapas', 'a resposta certa', 'o professor automático' | codigos/C4-exercicio.json |
| 15 | 3:45–4:10 | B5 | O teste é Python puro, com assert | Editor com C5 + painel de correção | Linha errada digitada → quadro amarelo 'Quase lá: O total_bruto esperado é 87.49, mas deu 42.79' desliza; linha certa digitada → círculo e check verde desenhados, texto 'Resposta correta' | codigos/C5-resposta-aluno.py, prints/08-exemplo-parecido.png, prints/09-solucao-referencia.png |
| 16 | 4:10–4:30 | B6 | Variável é o pote de mantimento… | Dois potes de cozinha com etiqueta 'produto' | Palavra 'Arroz' cai no pote; depois 'Macarrão' cai e 'Arroz' sai pela borda e some | — |
| 17 | 4:30–4:45 | B6 | Cada lição ganhou um quadro de pode e não pode | Print da lição com analogia e quadro Pode / Não pode | Recorte do quadro: coluna verde destacada item por item, depois a vermelha | prints/07-analogia-pode-nao-pode.png |
| 18 | 4:45–5:10 | B6 | Quando o aluno erra, aparece um exemplo parecido… | Prints: exemplo parecido → solução de referência → trilha | Cortes rápidos entre os três; na trilha, as estações acendem em sequência | prints/08-exemplo-parecido.png, prints/09-solucao-referencia.png, prints/01-trilha.png |
| 19 | 5:10–5:30 | B7 | Para publicar, juntei tudo em um arquivo só | Gravação de tela do upload no GitHub (o professor grava) | Arquivo python-na-pratica.html arrastado; clique em Commit changes | GRAVAR: upload no GitHub |
| 20 | 5:30–6:00 | B7 | um link que qualquer aluno abre… | Moldura de celular (prints/06-celular.png) e notebook (prints/02-licao-correcao.png) lado a lado | Contador 0 → 100 atividades; termina com a linha do C2b | prints/06-celular.png, prints/02-licao-correcao.png, codigos/C2b-teste-ok.txt |
| 21 | 6:00–6:25 | B8 | A IA sugere. O professor valida. | Frase em tela cheia, tipografia grande | 'A IA sugere.' aparece; pausa de 0,6 s; 'O professor valida.' entra embaixo com sublinhado vermelho desenhado | — |
| 22 | 6:25–6:40 | B8 | O link está na descrição… | Link + nome 'Professor Rafael Pereira' | Link digitado; QR code aparece ao lado (gerar o QR do link) | — |

## 6. Assets

- `assets/prints/`: prints reais da plataforma (1440 px de largura). Recorte e aproxime a área citada; não mostre a tela inteira pequena.
- `assets/codigos/`: os textos exatos que aparecem digitados (C1 a C5). C2 é uma versão resumida da saída real do verificador.
- Ilustrações (laboratório, food truck, potes, ícones): desenhe em SVG simples de traço, na paleta acima. Nada de banco de imagens com marca d'água.
- Cena 19 depende de gravação de tela feita pelo professor; deixe um placeholder com o texto "GRAVAÇÃO: upload no GitHub" até receber o arquivo.
- QR code da cena 22: gerar a partir de https://iasenai1111-ux.github.io/BI_Autopilot/python-na-pratica.html

## 7. Corte de 60 s em 9:16 (1080×1920)

Reaproveita a voz já gerada, cortando trechos. Reorganize as cenas na vertical (não apenas recorte o 16:9).

| Tempo | Áudio | Cenas |
| --- | --- | --- |
| 0–12 s | B1 inteiro | 1 e 3 |
| 12–30 s | B4, de 'Então pedi para a IA rodar…' até '…passava sem fazer nada' | 9 e 10 |
| 30–45 s | B5, de 'O segredo para rodar Python…' até '…a cozinha vai até ele' | 12 e 13 |
| 45–60 s | B8, de 'A IA sugere' até o fim | 21 e 22 |

Legenda queimada no terço de baixo, sem cobrir o código.

## 8. Legendas

faster-whisper sobre o áudio final; revisar a grafia de **Pyodide**, **WebAssembly**, **assert**, **GitHub Pages**, **SENAI**. Máximo 2 linhas, 38 caracteres por linha, Archivo 600, branco com contorno escuro.

## 9. Pronto quando

- [ ] As 22 cenas existem e cada uma dura o tempo da tabela (ajustado ao áudio real).
- [ ] Toda animação começa na deixa certa da voz (tolerância de 0,2 s).
- [ ] Nenhum texto sai da margem de 96 px; código legível no celular.
- [ ] O "35" e os erros usam vermelho; acertos usam verde; nada mais usa essas cores.
- [ ] Vídeo 16:9 com 6 min 40 s ± 10 s, 30 fps, áudio −14 LUFS.
- [ ] Corte 9:16 com 60 s ± 3 s.
- [ ] Legendas revisadas.
- [ ] Professor aprovou as etapas 1 a 4.

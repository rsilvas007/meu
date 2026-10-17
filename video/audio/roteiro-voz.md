# Roteiro da voz (pronto para colar no ElevenLabs)

Um arquivo por bloco: B1.mp3 … B8.mp3.

## B1 · Gancho
Eu criei uma plataforma inteira de Python para os meus alunos usando inteligência artificial. Em poucos minutos, a IA entregou tudo: lições, exercícios, correção automática. Parecia perfeito. Até eu testar. Trinta e cinco exercícios passavam sem o aluno escrever uma linha de código.

## B2 · A ideia
Eu sou professor no SENAI, e o meu desafio é sempre o mesmo: o aluno chega sem nunca ter programado. Eu queria um lugar onde ele praticasse Python com problemas de verdade. O caixa de um mercadinho. A planilha bagunçada do RH. O relatório de uma empresa com filiais em três países. E sem instalar nada, porque computador de laboratório é bloqueado.

## B3 · O prompt
O primeiro passo foi escrever um bom prompt. E prompt bom é prompt específico. Eu disse quem é o aluno, qual é o objetivo e quais tecnologias usar. Pedi oito níveis, cada um com um projeto real. Pedi que cada lição tivesse explicação curta, exemplo, erro comum e exercícios. Pedi correção automática, progresso salvo e que tudo rodasse no GitHub Pages, de graça. E o mais importante: pedi para construir em etapas, me mostrando cada parte antes de seguir. Quanto mais claro o pedido, menos a IA inventa.

## B4 · O teste que mudou tudo
A primeira versão ficou bonita. Só que eu não confio em código que eu não testei. Então pedi para a IA rodar cada um dos exercícios duas vezes: uma com o código que o aluno recebe, e outra com a solução. O resultado: em trinta e cinco exercícios, o código inicial já vinha com a resposta. O aluno clicava em verificar e passava sem fazer nada. E não parou aí. A planilha de funcionários tinha as colunas deslocadas por causa de uma vírgula. E o dia da semana estava errado em todas as trezentas e dez vendas. Nada disso aparece olhando a tela. Só aparece testando.

## B5 · Como funciona por dentro
Agora, vamos ver por dentro. O segredo para rodar Python direto no navegador se chama Pyodide. Ele é o próprio Python, convertido para WebAssembly, um formato que qualquer navegador entende. Pensa num food truck: em vez de o aluno ir até a cozinha, a cozinha vai até ele. O Python chega junto com a página, sem instalar nada. O conteúdo fica separado do código, em arquivos de texto. Cada exercício tem quatro partes: o código inicial, as dicas, a solução e um teste. O teste é Python puro, com assert. Por exemplo: se o total da compra não der oitenta e sete reais e quarenta e nove centavos, ele avisa o aluno o que conferir. E cada execução começa do zero, para que uma resposta antiga não faça o exercício passar por engano.

## B6 · Didática e visual
Depois veio a parte que faz o aluno aprender de verdade. Eu pedi analogias do dia a dia, do jeito que brasileiro entende. Variável é o pote de mantimento com etiqueta: se você despeja sal no pote do açúcar, o açúcar some. Cada lição ganhou um quadro de pode e não pode. Quando o aluno erra, aparece um exemplo parecido, que não entrega a resposta. E quando ele acerta do jeito mais difícil, a plataforma mostra uma solução de referência para comparar. No visual, tirei a cara de site gerado por IA: a trilha virou uma linha de produção, com uma estação para cada nível.

## B7 · No ar
Para publicar, juntei tudo em um arquivo só. Subi no GitHub, ativei o GitHub Pages, e pronto: um link que qualquer aluno abre no computador ou no celular. Sem servidor, sem mensalidade, sem instalar nada. São oito níveis e cem atividades, todas conferidas automaticamente: a solução passa, e o código inicial não passa sozinho.

## B8 · A lição
A inteligência artificial acelerou semanas de trabalho para algumas horas. Mas quem garantiu a qualidade foi o teste. A IA sugere. O professor valida. O link está na descrição. Abre, faz o primeiro exercício e me conta até qual nível você chegou.

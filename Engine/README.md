# GameVault Edu — protótipo acadêmico

Protótipo web em HTML, CSS e JavaScript puro sobre **Vídeo digital para Sistemas Multimídia**.

## Como executar

1. Extraia a pasta `GameVault-Edu`.
2. Abra `index.html` em um navegador atualizado (Chrome, Edge ou Firefox).
3. Para uma execução local mais consistente, abra a pasta no VS Code e use a extensão Live Server.

Não há dependências npm nem servidor obrigatório.

## Funcionalidades implementadas

- Página inicial e navegação responsiva.
- Seis módulos didáticos com navegação não linear.
- Narração dos módulos e apresentação com SpeechSynthesis do navegador.
- Reprodução de efeito sonoro WAV.
- Melodia original tocada via Web Audio API e arquivo MIDI para download.
- Vídeo MP4 original de demonstração.
- Ilustração SVG vetorial e imagens PNG matriciais originais.
- Animação CSS com controle de pausa/retomada.
- Quiz com banco de 18 questões, sorteio de 5 por tentativa e cálculo de percentual.

## Mídias e requisito de autoria

Os arquivos PNG, SVG, WAV, MIDI e MP4 incluídos foram gerados para este protótipo. A melodia MIDI é original e também é sintetizada no navegador para permitir a reprodução sem plugins.

**Importante para a entrega acadêmica:** o enunciado pede materiais originais produzidos pelo grupo. O WAV incluído é um efeito sonoro sintetizado de demonstração; recomenda-se gravar um efeito/voz real do grupo e incluí-lo como áudio digitalizado. Também é recomendável que o grupo produza sua própria gravação de voz para complementar a voz sintetizada do navegador, caso o professor interprete “feitos por vocês” como gravação autoral. A voz sintetizada usa a voz disponível no próprio navegador.

## Organização

- `index.html`: estrutura e conteúdo da aplicação.
- `css/style.css`: identidade visual, responsividade e animações.
- `js/lessons.js`: textos dos módulos.
- `js/quiz.js`: banco de perguntas.
- `js/multimedia.js`: áudio, música MIDI, voz sintetizada e animação.
- `js/main.js`: navegação, módulos e lógica do quiz.
- `assets/`: mídias originais do protótipo.

## Personalização do grupo

Antes da apresentação, atualizem o rodapé com nomes dos integrantes, turma e instituição; revisem o conteúdo com as referências indicadas pelo professor; e substituam/complementem o áudio de demonstração por gravações feitas pelo grupo.

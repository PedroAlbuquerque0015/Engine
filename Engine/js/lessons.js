const lessons = [
 {title:'O que é vídeo digital?',
    tag:'FUNDAMENTOS',
    intro:'Vídeo digital é uma sequência de imagens, chamadas quadros ou frames, apresentada em uma determinada frequência para criar a percepção de movimento. Em um arquivo digital, essas imagens e, quando houver, o áudio são representados por dados que podem ser armazenados, transmitidos e reproduzidos por dispositivos eletrônicos.'
    ,points:['Um vídeo é composto por uma sequência de quadros.'
    ,'O movimento percebido depende da apresentação contínua desses quadros.','Vídeos digitais podem incluir imagem, áudio, legendas e metadados.']
    ,key:'Pense em um trailer de jogo: ele reúne imagens em movimento, trilha sonora, efeitos e, muitas vezes, falas. Todos esses elementos formam uma experiência audiovisual.'},
 {title:'Frames, FPS e resolução'
    ,tag:'IMAGEM EM MOVIMENTO'
    ,intro:'Um frame é cada imagem individual que compõe um vídeo. FPS significa frames por segundo e indica quantos quadros são exibidos a cada segundo. A resolução descreve a quantidade de pixels que forma cada quadro, normalmente indicada pela largura e altura.'
    ,points:['24 FPS é uma taxa tradicional no cinema; 30 FPS e 60 FPS são comuns em vídeos digitais e jogos.'
    ,'Quanto maior a resolução, maior a quantidade de pixels por quadro.','FPS não é a mesma coisa que resolução: um mede frequência, o outro mede dimensões.']
    ,key:'Em jogos, 60 FPS significa que o sistema pode apresentar até 60 quadros por segundo. Isso tende a deixar movimentos e comandos visualmente mais fluidos.'},
 {title:'Formatos, codecs e compressão'
    ,tag:'ARQUIVOS',intro:'O formato de arquivo, frequentemente chamado de contêiner, organiza os dados de vídeo, áudio e informações adicionais. O codec é a tecnologia usada para codificar e decodificar o conteúdo. A compressão reduz o tamanho dos dados para facilitar armazenamento e transmissão.'
    ,points:['MP4 é um contêiner bastante utilizado.'
    ,'H.264/AVC e H.265/HEVC são exemplos de codecs de vídeo.'
    ,'Compressão com perdas reduz parte das informações; compressão sem perdas preserva os dados originais.']
    ,key:'Não confunda MP4 com H.264: MP4 é o contêiner; H.264 é um codec que pode ser utilizado dentro dele.'},
 {title:'Áudio e vídeo juntos'
    ,tag:'MULTIMÍDIA'
    ,intro:'Um vídeo pode combinar uma trilha visual com uma ou mais faixas de áudio. Para que a experiência faça sentido, som e imagem precisam estar sincronizados. O áudio pode conter diálogos, música, efeitos sonoros e sons ambientes.'
    ,points:['A sincronização mantém eventos sonoros alinhados aos acontecimentos visuais.'
    ,'O áudio digital também é representado por amostras.','A mixagem equilibra diálogos, música e efeitos.']
    ,key:'Em uma cutscene, imagine a boca de um personagem se movimentando sem correspondência com a fala. A falta de sincronização prejudica a experiência.'},
 {title:'Produção e edição'
    ,tag:'PRODUÇÃO'
    ,intro:'A produção de vídeo envolve planejamento, captura ou criação das imagens, edição e exportação. Na edição, os clipes podem ser cortados, organizados em uma linha do tempo, combinados com áudio, textos, transições e efeitos.'
    ,points:['Pré-produção: definir objetivo, roteiro e recursos.'
        ,'Produção: gravar ou gerar o material audiovisual.'
        ,'Pós-produção: editar, ajustar áudio, inserir elementos e exportar o vídeo.']
        ,key:'Para criar um trailer de jogo, a equipe seleciona cenas, organiza a narrativa, escolhe música e efeitos e exporta o resultado em um formato adequado.'},
 {title:'Vídeo nos videogames'
    ,tag:'NO UNIVERSO GAMER'
    ,intro:'Os videogames utilizam vídeo de diferentes maneiras. Trailers divulgam jogos; cutscenes apresentam cenas narrativas; vídeos de gameplay demonstram a experiência; e sequências pré-renderizadas podem apresentar cenas com alto nível de detalhe.'
    ,points:['Trailer: vídeo promocional que apresenta um jogo.'
    ,'Cutscene: sequência narrativa que interrompe ou complementa a interação.'
    ,'Gameplay: registro de uma partida ou demonstração da jogabilidade.']
    ,key:'O vídeo pode ser parte da narrativa, da divulgação ou do próprio material de aprendizagem sobre um jogo.'}
];

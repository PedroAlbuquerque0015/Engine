
// 1. ÁUDIO DIGITAL (WAV)

const sfxAudio = document.getElementById('sfxAudio');
const playSfx = document.getElementById('playSfx');
const audioStatus = document.getElementById('audioStatus');

// Reproduzir ou pausar o áudio
playSfx.addEventListener('click', async () => {
    try {
        if (sfxAudio.paused) {
            await sfxAudio.play();

            playSfx.textContent = 'Ⅱ';
            audioStatus.textContent = 'Reproduzindo...';

        } else {
            sfxAudio.pause();

            playSfx.textContent = '▶';
            audioStatus.textContent = 'Pausado';
        }

    } catch (erro) {
        audioStatus.textContent = 'Não foi possível reproduzir o áudio.';
    }
});

// Atualizar o botão quando o áudio terminar
sfxAudio.addEventListener('ended', () => {
    playSfx.textContent = '▶';
    audioStatus.textContent = 'WAV · demonstração original';
});


// 2. MÚSICA MIDI

// Notas da melodia original
const melody = [
    { n: 60, d: 0.28 },
    { n: 64, d: 0.28 },
    { n: 67, d: 0.42 },
    { n: 72, d: 0.42 },
    { n: 67, d: 0.28 },
    { n: 64, d: 0.28 },
    { n: 62, d: 0.42 },
    { n: 67, d: 0.42 },
    { n: 69, d: 0.28 },
    { n: 72, d: 0.28 },
    { n: 76, d: 0.55 },
    { n: 72, d: 0.28 },
    { n: 69, d: 0.28 },
    { n: 67, d: 0.65 }
];

// Variáveis da reprodução
let midiContext = null;
let midiTimers = [];
let midiPlaying = false;

const midiButton = document.getElementById('playMidi');
const midiStatus = document.getElementById('midiStatus');


// Parar a música
function stopMidi() {

    // Cancelar temporizadores
    midiTimers.forEach(clearTimeout);
    midiTimers = [];

    midiPlaying = false;

    midiButton.textContent = '▶';
    midiStatus.textContent = 'Melodia original · MIDI';

    // Fechar o contexto de áudio
    if (midiContext) {
        midiContext.close();
        midiContext = null;
    }
}


// Reproduzir ou parar a música
midiButton.addEventListener('click', async () => {

    if (midiPlaying) {
        stopMidi();
        return;
    }

    midiPlaying = true;

    midiButton.textContent = 'Ⅱ';
    midiStatus.textContent = 'Reproduzindo melodia...';

    // Criar o contexto de áudio
    midiContext = new (window.AudioContext || window.webkitAudioContext)();

    let time = midiContext.currentTime + 0.05;

    // Percorrer todas as notas da melodia
    melody.forEach(note => {

        const oscillator = midiContext.createOscillator();
        const gain = midiContext.createGain();

        // Definir o tipo e a frequência da nota
        oscillator.type = 'triangle';

        oscillator.frequency.value =
            440 * Math.pow(2, (note.n - 69) / 12);

        // Definir o volume da nota
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(0.12, time + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + note.d - 0.02);

        // Conectar os elementos de áudio
        oscillator.connect(gain);
        gain.connect(midiContext.destination);

        // Reproduzir a nota
        oscillator.start(time);
        oscillator.stop(time + note.d);

        // Avançar para a próxima nota
        time += note.d;
    });

    // Calcular a duração total da música
    const totalDuration = melody.reduce(
        (sum, note) => sum + note.d, 0
    );

    // Parar automaticamente quando terminar
    midiTimers.push(
        setTimeout(stopMidi, totalDuration * 1000 + 100)
    );
});









const lessonGrid = document.getElementById('lessonGrid');
const lessonView = document.getElementById('lessonView');
const lessonContent = document.getElementById('lessonContent');


// Abrir uma aula
lessonGrid.addEventListener('click', (e) => {

    const card = e.target.closest('[data-lesson]');

    if (!card) return;

    const lesson = lessons[Number(card.dataset.lesson)];

    lessonContent.innerHTML = `
        <span class="eyebrow">${lesson.tag}</span>

        <h2>${lesson.title}</h2>

        <p>${lesson.intro}</p>

        <h3>O que você precisa saber</h3>

        <ul>
            ${lesson.points.map(p => `<li>${p}</li>`).join('')}
        </ul>

        <div class="key-point">
            <b>EXEMPLO NO UNIVERSO GAMER</b>
            <br>
            ${lesson.key}
        </div>
    `;

    lessonView.hidden = false;

    lessonView.scrollIntoView({
        behavior: 'smooth'
    });

});


// Fechar a aula
document.getElementById('closeLesson').addEventListener('click', () => {

    lessonView.hidden = true;

});


//Menu

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');


menuToggle.addEventListener('click', () => {

    const abrir = nav.classList.toggle('abrir');

    menuToggle.setAttribute('aria-expanded', String(abrir));

});


nav.addEventListener('click', (e) => {

    if (e.target.closest('a')) {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

});



//Quiz


// Quantidade de perguntas e sorteadas
const totalQuestions = 5;
const totalBankQuestions = 15;


// Variáveis do quiz
let quizQuestions = [];
let quizIndex = 0;
let pontos = 0;
let selecionada = null;
let respondida = false;


// dom do quiz
const quizBox = document.getElementById('quizBox');
const quizResult = document.getElementById('quizResult');

const questionText = document.getElementById('questionText');
const answerList = document.getElementById('answerList');

const nextQuestion = document.getElementById('nextQuestion');
const feedback = document.getElementById('feedback');



// Embaralhar
function shuffle(items) {

    const a = [...items];

    for (let i = a.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [a[i], a[j]] = [a[j], a[i]];
    }

    return a;
}


// Iniciar o quiz
function startQuiz() {


    if (typeof questionBank === 'undefined') {
        alert('Erro: o banco de perguntas não ta ai.');
        return;
    }

    // Sortear 5 perguntas entre as 15 disponíveis
    quizQuestions = shuffle(questionBank).slice(0, totalQuestions);

    // Reiniciar as variáveis
    quizIndex = 0;
    pontos = 0;
    selecionada = null;
    respondida = false;

    // Mostrar o quiz e esconder o resultado
    quizBox.hidden = false;
    quizResult.hidden = true;

    // Exibir a pergunta
    renderQuestion();

    quizBox.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
}




function renderQuestion() {

    selecionada = null;
    respondida = false;

    const q = quizQuestions[quizIndex];

    // Atualizar o progresso
    document.getElementById('quizProgress').textContent =
        `PERGUNTA ${quizIndex + 1} DE ${totalQuestions}`;

    document.getElementById('quizCount').textContent =
        `${quizIndex} / ${totalQuestions}`;

    document.getElementById('quizProgressBar').style.width =
        `${quizIndex / totalQuestions * 100}%`;

   
    questionText.textContent = q.q;

    feedback.textContent = '';

    // Configurar o botão
    nextQuestion.disabled = true;
    nextQuestion.textContent = 'Confirmar resposta';

    // Limpar alternativas anteriores
    answerList.innerHTML = '';

    // Criar os botões das alternativas
    q.a.forEach((answer, i) => {

        const b = document.createElement('button');

        b.className = 'answer-option';

        b.textContent = `${String.fromCharCode(65 + i)}. ${answer}`;

        // Selecionar uma alternativa
        b.addEventListener('click', () => {

            if (respondida) return;

            selecionada = i;

           
            [...answerList.children].forEach(x => {
                x.classList.remove('selected');
            });

           
            b.classList.add('selected');

            
            nextQuestion.disabled = false;
        });

        answerList.appendChild(b);
    });
}


//Correção

nextQuestion.addEventListener('click', () => {

    const q = quizQuestions[quizIndex];

    //verificar a selecionada
    if (!respondida) {

        if (selecionada === null) return;

        respondida = true;

        // corrigir
        if (selecionada === q.c) {
            pontos++;
        }

        // Desabilitar as alternativas
        [...answerList.children].forEach((b, i) => {

            b.disabled = true;

            
            if (i === q.c) {
                b.style.borderColor = '#42d6a4';
            }

           
            else if (i === selecionada) {
                b.style.borderColor = '#f0798a';
            }
        });

        // Alterar o texto do botão
        nextQuestion.textContent =
            quizIndex === totalQuestions - 1
                ? 'Ver resultado'
                : 'Próxima pergunta';

        // Barra de progresso
        document.getElementById('quizProgressBar').style.width =
            `${(quizIndex + 1) / totalQuestions * 100}%`;

        return;
    }

    // Avançar para a próxima pergunta
    quizIndex++;

    if (quizIndex < totalQuestions) {
        renderQuestion();
    } else {
        showResult();
    }

});



//Exibir resultado

function showResult() {

    // Apagar o quiz
    quizBox.hidden = true;

    // Exibir o resultado
    quizResult.hidden = false;

    // Calcular a porcentagem
    const percent = Math.round(pontos / totalQuestions * 100);

    document.getElementById('resultScore').textContent =
        percent + '%';

    // Definir mensagem de acordo com o resultado
    document.getElementById('resultTitle').textContent =
        percent === 100
            ? 'Perfeito!'
            : percent >= 60
                ? 'Muito bem!'
                : 'Continue estudando!';

    // Exibir quantidade de acertos
    document.getElementById('resultText').textContent =
        `Você acertou ${pontos} de ${totalQuestions} perguntas. Seu aproveitamento nesta tentativa foi de ${percent}%.`;

    // Rolar a página até o resultado
    quizResult.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
}


const startQuizButton = document.getElementById('startQuiz');
const retryQuizButton = document.getElementById('retryQuiz');

// Verificar se os botões existem
if (startQuizButton && retryQuizButton) {

    // Botão para iniciar o quiz
    startQuizButton.addEventListener('click', function() {
        startQuiz();
    });

    // Botão para tentar novamente
    retryQuizButton.addEventListener('click', function() {
        startQuiz();
    });

} else {
    console.error('Erro: não foi possível encontrar os botões do quiz.');
}

// Acessando as perguntas do arquivo questions.js (Variável global definida no HTML)
// const questions

// --- REFERÊNCIAS DO DOM (homePopup e playQuizBtn REINTRODUZIDOS) ---
const homePopup = document.querySelector(".home-popup"); 
const configPopup = document.querySelector(".config-popup");
const quizPopup = document.querySelector(".quiz-popup");
const resultPopup = document.querySelector(".result-popup");

const quizContainer = document.querySelector(".quiz-container");
const timerDisplay = document.querySelector(".timer-duration");
const questionStatus = document.querySelector(".question-status");
const nextQuestionBtn = document.querySelector(".next-question-btn");
const answerOptions = document.querySelector(".answer-options");
const configContainer = document.querySelector(".config-container");
const resultMessage = document.querySelector(".result-message");

const playQuizBtn = document.querySelector(".play-quiz-btn"); // REINTRODUZIDO
const navLinks = document.querySelectorAll(".main-header .nav-link");
const categoryButtons = document.querySelectorAll(".category-option");
const startQuizBtn = document.querySelector(".start-quiz-btn");
const tryAgainBtn = document.querySelector(".try-again-btn");

const studyPopup = document.querySelector(".study-popup");
const studyTitle = document.getElementById("study-category-title");
const studyContentText = document.getElementById("study-content-text");
const studySubcategories = document.getElementById("study-subcategories");
const startQuizFromStudyBtn = document.querySelector(".start-quiz-from-study-btn");


// --- VARIÁVEIS DE ESTADO ---
const QUIZ_TIME_LIMIT = 15;
let currentTime = QUIZ_TIME_LIMIT;
let timer = null;

let quizCategory = "programação";
let numberOfQuestions = 10;
let disableSelection = false;
let correctAnswersCount = 0;
let questionsIndexHistory = [];
let currentQuestion = null;


// --- CONTEÚDO DE ESTUDO (CORRIGIDO E REESCRITO) ---
const studyContents = {
    programacao: {
        title: "Programação",
        // CORREÇÃO: O texto HTML foi encapsulado corretamente com crases (template literal)
        text: `
            <main>
                <h2>💡 Programação para Iniciantes: Guia Essencial</h2>
                <hr>
                
                <p>A <b>programação</b> é, fundamentalmente, a arte de dar <b>instruções</b> detalhadas e precisas a um <b>computador</b>. É o processo de traduzir ideias e soluções do mundo real em uma sequência de <b>comandos</b> que a máquina pode entender e executar. Sem essas instruções – que chamamos de <b>código-fonte</b> – os computadores não fariam nada sozinhos. É ela que permite a criação de tudo que usamos: <b>sites</b>, <b>aplicativos</b> e <b>softwares</b> complexos.</p>

                <h3>Por Que a Programação é Tão Importante Hoje?</h3>
                <hr>

                <p>Com o avanço tecnológico, a programação se tornou a espinha dorsal da nossa vida moderna. Ela permeia quase todos os aspectos do nosso dia a dia, desde a forma como nos comunicamos até a otimização de processos industriais. A programação é crucial para:</p>
                <ul>
                    <b>Revolução Tecnológica:</b> Conecta dispositivos como celulares, carros inteligentes e sistemas de saúde (<b>medicina</b>).</li>
                    <b>Inovação:</b> Impulsiona áreas de ponta como <b>Inteligência Artificial (IA)</b>, <b>Realidade Virtual</b> e <b>Internet das Coisas (IoT)</b>.</li>
                    <b>Habilidade Essencial:</b> No mercado de trabalho, a capacidade de programar desenvolve a <b>resolução de problemas</b>, o <b>pensamento crítico</b> e a <b>criatividade</b>, sendo valiosa em qualquer setor.</li>
                </ul>

                <h3>Os Quatro Pilares da Programação</h3>
                <hr>

                <p>Para construir qualquer projeto digital, o programador se apoia em quatro conceitos básicos:</p>
                <ol>
                    <b>Linguagem de Programação:</b> O "idioma" que serve de ponte entre o desenvolvedor e o computador (ex: Python, JavaScript).</li>
                    <b>Código-fonte:</b> O conjunto de comandos escritos na linguagem, que são as instruções diretas para a máquina.</li>
                    <b>Algoritmos de Programação:</b> A "receita" lógica ou o passo a passo bem definido para solucionar um problema ou executar uma tarefa.</li>
                    <b>Estrutura de Dados:</b> A forma organizada e eficiente com que os dados e informações são armazenados e manipulados dentro do programa.</li>
                </ol>

                <h3>Conhecendo Duas Linguagens Populares</h3>
                <hr>

                <p>Existem centenas de linguagens, cada uma ideal para um tipo de projeto. Duas das mais influentes são:</p>
                
              
        `,
        subcategories: ["JAVA", "HTML", "CSS", "PHP"]
    },
    quimica: {
        title: "Química",
        text: `
            <main>
                <p>A Química estuda a matéria e as transformações que ela sofre. Para o quiz, foque nos pilares da disciplina:</p>
                
                <h4>Estrutura Atômica e Tabela Periódica</h4>
                <p>Conheça a composição do átomo (prótons, nêutrons, elétrons) e a organização dos elementos na Tabela Periódica (períodos e grupos).</p>
                
                <h4>Ligações Químicas</h4>
                <p>As forças que mantêm os átomos unidos: Iônica (transferência de elétrons) e Covalente (compartilhamento de elétrons).</p>
                
                <h4>Reações e Estequiometria</h4>
                <p>Reconhecimento dos tipos de reações (síntese, decomposição) e o cálculo das proporções de reagentes e produtos (estequiometria).</p>
            </main>
        `,
        subcategories: []
    },
    historia: {
        title: "História",
        text: `
            <main>
                <p>A História é fundamental para entender o presente. Nossas perguntas abrangem grandes marcos e civilizações:</p>
                
                <h4>Grandes Civilizações</h4>
                <p>Foco nas características principais de civilizações antigas como Egito, Grécia e Roma.</p>
                
                <h4>Idade Média e Moderna</h4>
                <p>Conhecimento sobre o Feudalismo, o Renascimento e a Era das Grandes Navegações.</p>
                
                <h4>História Contemporânea</h4>
                <p>Foco nos eventos cruciais dos últimos séculos, como as Grandes Guerras Mundiais e a Guerra Fria.</p>
            </main>
        `,
        subcategories: []
    },
    entretenimento: {
        title: "Entretenimento",
        text: `
            <main>
                <p>Prepare-se para perguntas sobre cultura pop, filmes, séries, música e jogos que marcaram época!</p>
                
                <h4>Cinema e Séries</h4>
                <p>Filmes clássicos, blockbusters recentes e séries de TV populares.</p>
                
                <h4>Música e Literatura</h4>
                <p>Artistas renomados, gêneros musicais e obras literárias famosas.</p>
                
                <h4>Geek e Jogos</h4>
                <p>Conhecimentos gerais sobre o universo geek, personagens de quadrinhos e videogames icônicos.</p>
            </main>
        `,
        subcategories: []
    }
};


// --- FUNÇÕES DE NAVEGAÇÃO E LÓGICA ---

// Começo da função responsável por gerenciar a exibição das telas
const showScreen = (screenName) => {
    // homePopup REINTRODUZIDO
    const allScreens = [homePopup, configPopup, quizPopup, resultPopup, studyPopup];

    allScreens.forEach(screen => {
        if (screen) screen.classList.remove("active");
    });

    const targetScreen = document.querySelector(`.${screenName}`);
    if (targetScreen) {
        targetScreen.classList.add("active");
    }
};
// Fim da função responsável por gerenciar a exibição das telas


// Começo da função responsável por mostrar a tela de Estudo
const startStudy = (categoryKey) => {
    const content = studyContents[categoryKey];
    if (!content) return;

    showScreen("study-popup");

    studyTitle.textContent = content.title;
    studyContentText.innerHTML = content.text;

    studySubcategories.innerHTML = '';
    if (content.subcategories && content.subcategories.length > 0) {
        content.subcategories.forEach(sub => {
            const btn = document.createElement('button');
            btn.textContent = sub;
            studySubcategories.appendChild(btn);
        });
    }

    // Ativa o link de navegação correspondente
    navLinks.forEach(link => link.classList.remove("active"));
    const activeLink = document.querySelector(`.nav-link[data-category="${categoryKey}"]`);
    if (activeLink) {
        activeLink.classList.add("active");
    }

    startQuizFromStudyBtn.setAttribute('data-category', categoryKey);
};
// Fim da função responsável por mostrar a tela de Estudo

// Começo da função responsável por mostrar a tela de Configuração
const startConfig = (category) => {
    showScreen("config-popup");

    // Garante que o botão de categoria na Configuração está ativo
    categoryButtons.forEach(btn => {
        btn.classList.remove("active");
        if (btn.textContent.toLowerCase() === category.toLowerCase()) {
            btn.classList.add("active");
        }
    });

    // Garante que o link "Início" do cabeçalho está ativo
    navLinks.forEach(link => link.classList.remove("active"));
    document.querySelector('.nav-link[data-target="home-popup"]').classList.add("active");
};
// Fim da função responsável por mostrar a tela de Configuração


// Começo da função responsável por iniciar o temporizador
const startTimer = () => {
  timer = setInterval(() => {
    currentTime--;
    timerDisplay.textContent = `${currentTime}s`;
    if (currentTime <= 0) {
      clearInterval(timer);
      disableSelection = true;

      quizContainer.querySelector(".quiz-timer").style.background = "#FF0000";

      highlightCorrectAnswer();

      answerOptions.querySelectorAll(".answer-option").forEach((option) => (option.style.pointerEvents = "none"));
      nextQuestionBtn.classList.add("active");
    }
    if (currentTime < 5) {
        quizContainer.querySelector(".quiz-timer").style.background = "#FF0000";
    }
  }, 1000);
};
// Fim da função responsável por iniciar o temporizador


// Começo da função responsável por resetar o temporizador
const resetTimer = () => {
    clearInterval(timer);
    currentTime = QUIZ_TIME_LIMIT;
    timerDisplay.textContent = `${currentTime}s`;
    quizContainer.querySelector(".quiz-timer").style.background = "#000000";
};
// Fim da função responsável por resetar o temporizador


// Começo da função responsável por buscar uma pergunta aleatória não repetida
const getRandomQuestion = () => {
  if (typeof questions === 'undefined') {
      console.error("questions.js não carregado ou variável 'questions' indefinida.");
      return null;
  }
  
  const categoryData = questions.find(q => q.category === quizCategory);
  if (!categoryData) return null;

  const availableQuestions = categoryData.questions.filter((_, index) => !questionsIndexHistory.includes(index));

  if (availableQuestions.length === 0 || questionsIndexHistory.length >= numberOfQuestions) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * availableQuestions.length);
  const questionToAsk = availableQuestions[randomIndex];
  
  const questionIndexInOriginalList = categoryData.questions.findIndex(q => q.question === questionToAsk.question);

  questionsIndexHistory.push(questionIndexInOriginalList);
  return questionToAsk;
};
// Fim da função responsável por buscar uma pergunta aleatória não repetida


// Começo da função responsável por destacar a resposta correta
const highlightCorrectAnswer = () => {
  const options = answerOptions.querySelectorAll(".answer-option");
  options.forEach((option, index) => {
    if (currentQuestion.correctAnswer === index) {
      option.classList.add("correct");
    }
    option.style.pointerEvents = "none";
  });
};
// Fim da função responsável por destacar a resposta correta


// Começo da função responsável por processar a resposta do usuário
const handleAnswer = (option, answerIndex) => {
  if (disableSelection) return;
  clearInterval(timer);
  disableSelection = true;

  const isCorrect = currentQuestion.correctAnswer === answerIndex;
  option.classList.add(isCorrect ? "correct" : "incorrect");
  !isCorrect ? highlightCorrectAnswer() : correctAnswersCount++;

  const iconHTML = `<span class="material-symbols-rounded">${isCorrect ? "done" : "close"}</span>`;
  option.innerHTML += iconHTML;

  answerOptions.querySelectorAll(".answer-option").forEach((opt) => (opt.style.pointerEvents = "none"));
  nextQuestionBtn.classList.add("active");
};
// Fim da função responsável por processar a resposta do usuário


// Começo da função responsável por renderizar a próxima pergunta
const renderQuestion = () => {
  currentQuestion = getRandomQuestion();
  if (!currentQuestion) {
      endQuiz();
      return;
  }
  disableSelection = false;
  resetTimer();
  startTimer();

  nextQuestionBtn.classList.remove("active");

  quizContainer.querySelector(".question-text").textContent = currentQuestion.question;

  questionStatus.innerHTML = `<b>${questionsIndexHistory.length}</b> de <b>${numberOfQuestions}</b> Questões`;

  answerOptions.innerHTML = "";

  currentQuestion.options.forEach((option, index) => {
    const li = document.createElement("li");
    li.classList.add("answer-option");
    li.textContent = option;
    answerOptions.append(li);
    li.addEventListener("click", () => handleAnswer(li, index));
  });
};
// Fim da função responsável por renderizar a próxima pergunta


// Começo da função responsável por encerrar o quiz e mostrar o resultado
const endQuiz = () => {
    resetTimer();
    showScreen("result-popup");

    const percentage = (correctAnswersCount / numberOfQuestions) * 100;
    let message;

    if (percentage >= 80) {
        message = `Parabéns! Você acertou <b>${correctAnswersCount}</b> de <b>${numberOfQuestions}</b> questões. Excelente!`;
    } else if (percentage >= 50) {
        message = `Bom trabalho! Você acertou <b>${correctAnswersCount}</b> de <b>${numberOfQuestions}</b> questões.`;
    } else {
        message = `Você acertou <b>${correctAnswersCount}</b> de <b>${numberOfQuestions}</b> questões. Tente novamente para melhorar!`;
    }

    resultMessage.innerHTML = message;
};
// Fim da função responsável por encerrar o quiz e mostrar o resultado


// Começo da função responsável por iniciar o quiz (transição da Configuração para o Quiz)
const startQuiz = () => {
    showScreen("quiz-popup");

    quizCategory = configContainer.querySelector(".category-option.active").textContent.toLowerCase();
    numberOfQuestions = parseInt(configContainer.querySelector(".question-option.active").textContent);

    questionsIndexHistory = [];
    correctAnswersCount = 0;

    navLinks.forEach(link => link.classList.remove("active"));

    renderQuestion();
};
// Fim da função responsável por iniciar o quiz


// --- EVENT LISTENERS ---

// 1. Listener para o botão PLAY (Tela Home) -> Abre a Configuração
playQuizBtn.addEventListener("click", () => {
    // Usa o texto do primeiro botão de categoria como padrão para iniciar a Configuração
    startConfig(categoryButtons[0].textContent); 
});

// 2. Listeners para os links de navegação do cabeçalho
navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        const target = link.getAttribute("data-target");
        const category = link.getAttribute("data-category");
        
        if (target === "home-popup") {
            // Clicou em "Início" -> Volta para a Home e a ativa
            showScreen("home-popup");
            navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        } else if (target === "study-popup") {
            // Clicou em uma categoria para estudar
            startStudy(category);
        }
    });
});

// 3. Listener: Botão "Próximo/Começar" na tela de configuração
startQuizBtn.addEventListener("click", startQuiz);

// 4. Listener: Botão "Tentar Novamente" na tela de resultados
tryAgainBtn.addEventListener("click", () => {
    // Volta para a tela Home e ativa o link "Início"
    showScreen("home-popup");
    document.querySelector('.nav-link[data-target="home-popup"]').classList.add("active");
});

// 5. Listener: Botão "Começar Quiz" na tela de Estudo
startQuizFromStudyBtn.addEventListener("click", (e) => {
    const categoryName = e.currentTarget.getAttribute('data-category');
    const categoryDisplayName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
    
    // Define a categoria na tela de Configuração e transiciona para a Configuração
    startConfig(categoryDisplayName);
});

// 6. Listener: Botão "Próximo" dentro do Quiz
nextQuestionBtn.addEventListener("click", () => {
    if (questionsIndexHistory.length < numberOfQuestions) {
        renderQuestion();
    } else {
        endQuiz();
    }
});


// 7. Listeners para a seleção de Categoria e N. de Questões (Mantidos)
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

document.querySelectorAll(".question-option").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".question-option").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});
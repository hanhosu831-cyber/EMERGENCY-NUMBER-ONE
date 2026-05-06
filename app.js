// DOM Elements
const views = document.querySelectorAll('.view');
const navCards = document.querySelectorAll('.nav-card');
const backBtns = document.querySelectorAll('.back-btn');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');

// State
let currentTopic = '';
let currentQuestionIndex = 0;
let score = 0;

// Quiz Data
const quizData = {
    fire: [
        { q: "If a fire breaks out, you should immediately use the elevator to escape.", a: "X", explanation: "Never use elevators during a fire. Use the stairs." },
        { q: "You should yell '불이야!' (Bul-i-ya) to alert others of a fire.", a: "O", explanation: "'불이야!' means 'Fire!'" },
        { q: "When smoke is thick, you should crawl low to the ground.", a: "O", explanation: "Smoke rises, so the air is cleaner near the floor." }
    ],
    phishing: [
        { q: "If police call and ask for your bank password to 'protect your account', you should give it to them.", a: "X", explanation: "Police will NEVER ask for your password." },
        { q: "If someone calls asking for money urgently, you should hang up and verify their identity.", a: "O", explanation: "Always verify through official channels." },
        { q: "Voice phishing is rare in Korea, so you don't need to worry.", a: "X", explanation: "Voice phishing is a common crime targeting students." }
    ],
    earthquake: [
        { q: "During an earthquake, you should hide under a sturdy desk or table.", a: "O", explanation: "This protects you from falling objects." },
        { q: "Run outside immediately when the shaking starts.", a: "X", explanation: "Wait until the shaking stops before evacuating." },
        { q: "Leave the door open to secure an exit route.", a: "O", explanation: "Earthquakes can warp door frames, trapping you inside." }
    ]
};

// Navigation Logic
function switchView(viewId) {
    views.forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    
    // Reset specific states
    if (viewId === 'view-quiz') resetQuizSelection();
    if (viewId === 'view-translator') document.getElementById('translation-result').classList.add('hidden');
    if (viewId === 'view-report') document.getElementById('report-guide').classList.add('hidden');
}

navCards.forEach(card => {
    card.addEventListener('click', () => {
        switchView(card.dataset.target);
    });
});

backBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        switchView(btn.dataset.target);
    });
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    switchView('view-dashboard');
});

logoutBtn.addEventListener('click', () => {
    switchView('view-login');
});

// Quiz Logic
const topicBtns = document.querySelectorAll('.topic-btn');
const quizSelection = document.getElementById('quiz-selection');
const quizActive = document.getElementById('quiz-active');
const quizResult = document.getElementById('quiz-result');
const quizQuestion = document.getElementById('quiz-question');
const quizFeedback = document.getElementById('quiz-feedback');
const nextBtn = document.getElementById('next-question-btn');
const scoreDisplay = document.getElementById('quiz-score');
const oxBtns = document.querySelectorAll('.ox-btn');

topicBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        currentTopic = btn.dataset.topic;
        currentQuestionIndex = 0;
        score = 0;
        document.getElementById('quiz-title').textContent = btn.textContent;
        quizSelection.classList.add('hidden');
        quizActive.classList.remove('hidden');
        loadQuestion();
    });
});

function loadQuestion() {
    const question = quizData[currentTopic][currentQuestionIndex];
    quizQuestion.textContent = question.q;
    quizFeedback.textContent = '';
    quizFeedback.style.color = '';
    scoreDisplay.textContent = `Score: ${score}`;
    nextBtn.classList.add('hidden');
    oxBtns.forEach(b => b.disabled = false);
}

oxBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const selected = btn.dataset.answer;
        const correct = quizData[currentTopic][currentQuestionIndex].a;
        const explanation = quizData[currentTopic][currentQuestionIndex].explanation;
        
        oxBtns.forEach(b => b.disabled = true);
        
        if (selected === correct) {
            quizFeedback.textContent = "Correct! " + explanation;
            quizFeedback.style.color = "var(--success-color)";
            score++;
            scoreDisplay.textContent = `Score: ${score}`;
        } else {
            quizFeedback.textContent = "Incorrect. " + explanation;
            quizFeedback.style.color = "var(--danger-color)";
        }
        
        nextBtn.classList.remove('hidden');
    });
});

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData[currentTopic].length) {
        loadQuestion();
    } else {
        showQuizResult();
    }
});

function showQuizResult() {
    quizActive.classList.add('hidden');
    quizResult.classList.remove('hidden');
    document.getElementById('final-score').textContent = `${score} / ${quizData[currentTopic].length}`;
}

document.getElementById('retry-quiz-btn').addEventListener('click', resetQuizSelection);

function resetQuizSelection() {
    quizSelection.classList.remove('hidden');
    quizActive.classList.add('hidden');
    quizResult.classList.add('hidden');
}

// Translator Logic
const phraseBtns = document.querySelectorAll('.phrase-btn');
const translationResult = document.getElementById('translation-result');
const koreanOutput = document.getElementById('korean-output');

phraseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        koreanOutput.textContent = btn.dataset.kor;
        translationResult.classList.remove('hidden');
        translationResult.style.animation = 'none';
        translationResult.offsetHeight; // trigger reflow
        translationResult.style.animation = 'fadeIn 0.3s ease-in-out';
    });
});

document.getElementById('play-audio-btn').addEventListener('click', () => {
    if ('speechSynthesis' in window) {
        const text = koreanOutput.textContent;
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ko-KR';
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Text-to-speech is not supported in your browser.");
    }
});

// Report Logic
const reportCards = document.querySelectorAll('.report-card');
const reportGuide = document.getElementById('report-guide');

reportCards.forEach(card => {
    card.addEventListener('click', () => {
        const number = card.dataset.number;
        document.getElementById('guide-title').textContent = `How to report to ${number}`;
        document.getElementById('call-btn').href = `tel:${number}`;
        reportGuide.classList.remove('hidden');
        
        reportCards.forEach(c => c.style.borderColor = 'var(--glass-border)');
        card.style.borderColor = number === '112' ? '#2196f3' : '#f44336';
    });
});

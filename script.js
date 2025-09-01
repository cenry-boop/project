const quizData = [
    { question: "What is the capital of Kenya?", answers: ["Nairobi", "Mombasa", "Kisumu", "Eldoret"], correct: "Nairobi" },
    { question: "Which planet is known as the Red Planet?", answers: ["Earth", "Mars", "Jupiter", "Venus"], correct: "Mars" },
    { question: "What is 5 + 7?", answers: ["10", "12", "13", "11"], correct: "12" },
    { question: "HTML stands for?", answers: ["HyperText Markup Language","Home Tool Markup Language","Hyperlinks Text Mark Language","Hyper Tool Multi Language"], correct: "HyperText Markup Language" },
    { question: "Which language is used for styling web pages?", answers: ["HTML","JQuery","CSS","Python"], correct: "CSS" }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const totalEl = document.getElementById("total");
const progressEl = document.getElementById("progress");

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.innerText = q.question;
    answersEl.innerHTML = "";
    nextBtn.classList.add("hidden");

    q.answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.classList.add("answer-btn");
        btn.innerText = answer;
        btn.addEventListener("click", () => selectAnswer(btn, answer));
        answersEl.appendChild(btn);
    });

    updateProgress();
}

function selectAnswer(btn, answer) {
    const correctAnswer = quizData[currentQuestion].correct;
    if(answer === correctAnswer){
        btn.classList.add("correct");
        score++;
    } else {
        btn.classList.add("wrong");
        // highlight correct button
        Array.from(answersEl.children).forEach(b => {
            if(b.innerText === correctAnswer) b.classList.add("correct");
        });
    }
    Array.from(answersEl.children).forEach(b => b.disabled = true);
    nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if(currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.getElementById("quiz-container").classList.add("hidden");
    resultEl.classList.remove("hidden");
    scoreEl.innerText = score;
    totalEl.innerText = quizData.length;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultEl.classList.add("hidden");
    document.getElementById("quiz-container").classList.remove("hidden");
    loadQuestion();
}

function updateProgress() {
    const percent = ((currentQuestion) / quizData.length) * 100;
    progressEl.style.width = percent + "%";
}

// Initialize first question
loadQuestion();

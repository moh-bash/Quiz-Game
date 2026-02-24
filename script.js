// all document elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answrContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-messge");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// quiz data
const quizData = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "Berlin", correct: false },
            { text: "Madrid", correct: false },
            { text: "Paris", correct: true },
            { text: "Rome", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false }
        ]
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true }
        ]
    }
];

// quiz state
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizData.length;
maxScoreSpan.textContent = quizData.length;

// start quiz
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restart);

function startQuiz() {
    currentQuestionIndex = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion(){
    answersDisabled = false;
    const currentQuestion = quizData[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    const progressPercent = (currentQuestionIndex / quizData.length) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;
    answrContainer.innerHTML ="";
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");
        button.dataset.correct = answer.correct;
        button.addEventListener("click", selectAnswer);
        answrContainer.appendChild(button);
    });

}

function selectAnswer(e){
    if(answersDisabled) return;
    answersDisabled = true;
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === "true";
    if(correct){
        score++;
        scoreSpan.textContent = score;
    }
    Array.from(answrContainer.children).forEach(button => {
        button.disabled = true;
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        } else {
            button.classList.add("incorrect");
        }   
    });
    setTimeout(() => {
        currentQuestionIndex++;
        if(currentQuestionIndex < quizData.length){
            showQuestion();
        }
        else{
            showResult();
        }
    }
    , 1000);
}
function showResult(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScoreSpan.textContent = score;
    if(score === quizData.length){
        resultMessage.textContent = "Excellent! You got all questions right!";
    } else if(score > quizData.length / 2){
        resultMessage.textContent = "Good job! You scored above average.";
    } else {
        resultMessage.textContent = "Better luck next time! Keep practicing.";
    }
}


function restart(){
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
    scoreSpan.textContent = 0;
}
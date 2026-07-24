// =====================================
// Family Quiz Party
// Version 2 Game Engine
// =====================================

// ---------- Game State ----------

let currentQuestion = 0;
let score = 0;
let questionLocked = false;
let answerHistory = [];

// ---------- Colours ----------

const answerColors = [
    "redButton",
    "blueButton",
    "yellowButton",
    "greenButton"
];

// ---------- HTML ----------

const homeScreen = document.getElementById("homeScreen");
const quizScreen = document.getElementById("quizScreen");

const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");

const questionNumber = document.getElementById("questionNumber");
const scoreLabel = document.getElementById("score");
const questionText = document.getElementById("questionText");
const answerContainer = document.getElementById("answerContainer");

const feedbackPanel = document.getElementById("feedbackPanel");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackText = document.getElementById("feedbackText");

const resultScreen =
document.getElementById("resultScreen");

const finalScore =
document.getElementById("finalScore");

const correctCount =
document.getElementById("correctCount");

const playAgainButton =
document.getElementById("playAgainButton");

// ---------- Events ----------

startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", nextQuestion);
playAgainButton.onclick = startGame;

// =====================================
// Start Game
// =====================================

function startGame() {

    currentQuestion = 0;
    score = 0;
    answerHistory = [];

    homeScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
}

// =====================================
// Show Question
// =====================================

function showQuestion() {
    nextButton.disabled = true;
    questionLocked = false;

    feedbackPanel.classList.add("hidden");
    feedbackTitle.textContent = "";
    feedbackText.textContent = "";
    
    const q = QUESTIONS[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${QUESTIONS.length}`;

    scoreLabel.textContent = `⭐ Score: ${score}`;

    questionText.textContent =
        q.question;

    answerContainer.innerHTML = "";

    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.className =
            `menuButton ${answerColors[index]}`;

        button.onclick = () => selectAnswer(index);

        answerContainer.appendChild(button);

    });
    nextButton.disabled = false;
}

// =====================================
// Select Answer
// =====================================

function selectAnswer(selectedIndex) {

    if (questionLocked) return;

    questionLocked = true;

    const q = QUESTIONS[currentQuestion];

    answerHistory.push({

    question: q.question,

    selected: selectedIndex,

    correct: q.correct,

    selectedText: q.answers[selectedIndex],

    correctText: q.answers[q.correct],

    isCorrect: selectedIndex === q.correct,

    explanation: q.explanation

    });

    const buttons =
        answerContainer.querySelectorAll("button");

    // Lock every button

    buttons.forEach((button, index) => {

        button.disabled = true;

        // Hide buttons that are neither selected nor correct
        if (index !== selectedIndex && index !== q.correct) {
            button.style.display = "none";
        }

    });

    // Show correct answer

buttons[q.correct].classList.add("correct");

if (selectedIndex === q.correct) {

    buttons[q.correct].innerHTML =
        "✅ <strong>Your Answer (Correct!)</strong><br>" +
        q.answers[q.correct];

} else {

    buttons[selectedIndex].classList.add("wrong");

    buttons[selectedIndex].innerHTML =
        "❌ <strong>Your Answer</strong><br>" +
        q.answers[selectedIndex];

    buttons[q.correct].innerHTML =
        "✅ <strong>Correct Answer</strong><br>" +
        q.answers[q.correct];

}

    if (selectedIndex === q.correct) {

        score += 100;

        feedbackTitle.textContent = "✅ Eo ôi, giỏi vãi!";

    } else {

        buttons[selectedIndex].classList.add("wrong");

        feedbackTitle.textContent = "❌ Sai rồi lêu lêu";

        feedbackText.textContent =
        `Correct answer: ${q.answers[q.correct]}

        ${q.explanation || ""}`;

    }

    feedbackText.textContent =
    q.explanation || "";

    scoreLabel.textContent =
        `⭐ ${score}`;

    if (currentQuestion === QUESTIONS.length - 1) {

        nextButton.textContent = "🏆 View Results";

    } else {

        nextButton.textContent = "▶ Next Question";

    }

    feedbackPanel.classList.remove("hidden");

}

// =====================================
// Next Question
// =====================================

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < QUESTIONS.length) {

        showQuestion();

    } else {

        showResults();

    }

}

// =====================================
// Results
// =====================================

function showResults(){

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    finalScore.textContent =
        `⭐ ${score} points`;

    const correct =
        answerHistory.filter(a => a.isCorrect).length;

    correctCount.textContent =
        `Correct Answers: ${correct} / ${QUESTIONS.length}`;

}

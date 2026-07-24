// =====================================
// Family Quiz Party
// Version 2 Game Engine
// =====================================

// ---------- Game State ----------

let currentQuestion = 0;
let score = 0;
let questionLocked = false;
let answerHistory = [];
let playerName = "";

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

const playerNameInput =
document.getElementById("playerName");

const questionImage =
    document.getElementById("questionImage");
// ---------- Events ----------

startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", nextQuestion);
playAgainButton.onclick = goHome;

// =====================================
// Start Game
// =====================================

function startGame() {

    playerName = playerNameInput.value.trim();

    if(playerName === ""){

        playerName = "bạn";

    }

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

    updateQuestionImage(q);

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

        feedbackTitle.textContent = ` 🎉 Èo ôi, ${playerName} giỏi vãi!`;

    } else {

        buttons[selectedIndex].classList.add("wrong");

        feedbackTitle.textContent = `❌ Sai rồi lêu lêu ${playerName} 😄`;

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
    
    nextButton.disabled = false;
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
    saveHighScore();
    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    finalScore.textContent =
        `⭐ ${score} points`;

    const correct =
        answerHistory.filter(a => a.isCorrect).length;

    correctCount.textContent =
        `Correct Answers: ${correct} / ${QUESTIONS.length}`;

}

function saveHighScore(){

    let scores =
        JSON.parse(localStorage.getItem("highScores")) || [];

    scores.push({

        name: playerName,

        score: score

    });

    scores.sort((a,b)=>b.score-a.score);

    scores = scores.slice(0,10);

    localStorage.setItem(
        "highScores",
        JSON.stringify(scores)
    );

}

function updateLeaderboard(){

    const board =
        document.getElementById("leaderboard");

    let scores =
        JSON.parse(localStorage.getItem("highScores")) || [];

    board.innerHTML="";

    scores.forEach((player,index)=>{

        const row=document.createElement("div");

        row.textContent =
        `${index+1}. ${player.name} - ${player.score}`;

        board.appendChild(row);

    });

}
updateLeaderboard();

function goHome() {

    quizScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");

    updateLeaderboard();

    playerNameInput.focus();

}

function updateQuestionImage(q) {

    if (q.image) {

        questionImage.src = "images/" + q.image;
        questionImage.style.display = "block";

    } else {

        questionImage.removeAttribute("src");
        questionImage.style.display = "none";

    }

}
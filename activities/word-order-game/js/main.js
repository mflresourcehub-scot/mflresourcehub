
/* ==========================================
   MFL RESOURCE HUB
   Word Order Game
========================================== */


/* ==========================================
   Page Elements
========================================== */

const titleElement =
    document.getElementById("game-title");

const subtitleElement =
    document.getElementById("activity-subtitle");

const languageTag =
    document.getElementById("language-tag");

const qualificationTag =
    document.getElementById("qualification-tag");

const instructionText =
    document.getElementById("instruction-text");

const englishClueElement =
    document.getElementById("english-clue");

const wordBankElement =
    document.getElementById("word-bank");

const answerAreaElement =
    document.getElementById("answer-area");

const answerSentenceElement =
    document.getElementById("answer-sentence");

const checkButton =
    document.getElementById("check-button");

const resetButton =
    document.getElementById("reset-button");

const hintButton =
    document.getElementById("hint-button");

const nextButton =
    document.getElementById("next-button");

const feedbackPanel =
    document.getElementById("feedback-panel");

const progressText =
    document.getElementById("progress-text");

const progressFill =
    document.getElementById("progress-fill");

const progressTrack =
    document.getElementById("progress-track");

const progressPercentage =
    document.getElementById("progress-percentage");

const scoreValue =
    document.getElementById("score-value");

const timerValue =
    document.getElementById("timer-value");

const gameContainer =
    document.getElementById("game-container");

const completionPanel =
    document.getElementById("completion-panel");

const exitButton =
    document.getElementById("exit-button");

const completionExitButton =
    document.getElementById("completion-exit-button");

const playAgainButton =
    document.getElementById("play-again-button");


/* ==========================================
   Game State
========================================== */

let currentSentence = null;
let currentSentenceIndex = 0;

let attempts = 0;
let totalAttempts = 0;

let completedQuestions = 0;
let firstTryCorrect = 0;

let hintsUsed = 0;
let currentQuestionHintUsed = false;

let sentenceCompleted = false;
let activityCompleted = false;

let startTime = null;
let timerInterval = null;


/* ==========================================
   Initialise Activity
========================================== */

function initialiseActivity() {

    titleElement.textContent =
        gameData.topic || gameData.title;

    subtitleElement.textContent =
        gameData.activityType || "Word Order";

    languageTag.textContent =
        gameData.language || "German";

    qualificationTag.textContent =
        gameData.qualification || "";

    qualificationTag.hidden =
        !gameData.qualification;

    instructionText.textContent =
        gameData.instruction ||
        `Translate the sentence into ${gameData.language || "German"}.`;

    document.title =
        `${gameData.topic || gameData.title} | MFL Resource Hub`;

    gameContainer.classList.toggle(

        "no-colour-coding",

        gameData.colourCoding === false

    );

    if (
        !Array.isArray(gameData.sentences) ||
        gameData.sentences.length === 0
    ) {

        showFeedback(
            "No questions are available for this activity.",
            "error"
        );

        checkButton.disabled = true;
        resetButton.disabled = true;

        return;
    }

    startActivity();
}


/* ==========================================
   Start or Restart Activity
========================================== */

function startActivity() {

    currentSentenceIndex = 0;

    attempts = 0;
    totalAttempts = 0;

    completedQuestions = 0;
    firstTryCorrect = 0;

    hintsUsed = 0;
    currentQuestionHintUsed = false;

    sentenceCompleted = false;
    activityCompleted = false;

    completionPanel.classList.add("hidden");

    gameContainer.classList.remove("hidden");

    loadSentence(currentSentenceIndex);

    startTimer();

    updateProgress();
}


/* ==========================================
   Load Sentence
========================================== */

function loadSentence(sentenceIndex) {

    currentSentence =
        gameData.sentences[sentenceIndex];

    englishClueElement.textContent =
        currentSentence.english;

    wordBankElement.innerHTML = "";

    answerSentenceElement.innerHTML = "";

    wordBankElement.scrollLeft = 0;

    answerSentenceElement.scrollLeft = 0;

    attempts = 0;

    currentQuestionHintUsed = false;

    sentenceCompleted = false;

    checkButton.disabled = false;

    resetButton.disabled = false;

    hintButton.classList.add("hidden");

    nextButton.classList.add("hidden");

    clearFeedback();

    answerAreaElement.classList.remove(
        "answer-correct",
        "answer-incorrect"
    );

    const shuffledWords =
        shuffle(currentSentence.words);

    shuffledWords.forEach((word, index) => {

        const wordBox =
            document.createElement("button");

        wordBox.type = "button";

        wordBox.classList.add("word");

        if (word.type) {
            wordBox.classList.add(word.type);
        }

        wordBox.textContent = word.text;

        wordBox.dataset.order = word.order;

        wordBox.dataset.type = word.type || "";

        wordBox.dataset.text = word.text;

        wordBox.dataset.bankOrder = index;

        wordBankElement.appendChild(wordBox);

    });

    setDragEngineLocked(false);

    updateAnswerPlaceholder();

    updateProgress();
}


/* ==========================================
   Check Answer
========================================== */

function checkAnswer() {

    if (
        sentenceCompleted ||
        activityCompleted ||
        draggedItem
    ) {
        return;
    }

    const answerWords = Array.from(

        answerSentenceElement.querySelectorAll(".word")

    );

    const expectedWords = [...currentSentence.words]

        .sort((a, b) => a.order - b.order)

        .map(word => word.text);

    const total = expectedWords.length;

    if (answerWords.length === 0) {

        showFeedback(
            "Move some words into the answer area first.",
            "hint"
        );

        return;
    }

    attempts++;

    totalAttempts++;

    let correct = 0;

    answerWords.forEach((word, index) => {

        if (
            word.dataset.text ===
            expectedWords[index]
        ) {
            correct++;
        }

    });

    const fullyCorrect =

        correct === total &&

        answerWords.length === total;

    if (fullyCorrect) {

        sentenceCompleted = true;

        completedQuestions++;

        if (attempts === 1) {
            firstTryCorrect++;
        }

        answerAreaElement.classList.remove(
            "answer-incorrect"
        );

        answerAreaElement.classList.add(
            "answer-correct"
        );

        showFeedback(
            "🎉 100% Correct! Well done.",
            "success"
        );

        checkButton.disabled = true;

        resetButton.disabled = true;

        hintButton.classList.add("hidden");

        nextButton.classList.remove("hidden");

        nextButton.textContent =

            currentSentenceIndex ===
            gameData.sentences.length - 1

                ? "Finish Activity →"

                : "Next →";

        setDragEngineLocked(true);

        updateProgress();

        nextButton.focus();

    } else {

        answerAreaElement.classList.add(
            "answer-incorrect"
        );

        showFeedback(
            `${correct} out of ${total} correct. Try again.`,
            "error"
        );

        if (
            attempts >= 2 &&
            currentSentence.hint?.length
        ) {

            hintButton.classList.remove("hidden");

        }
    }
}


/* ==========================================
   Reset Current Answer
========================================== */

function resetAnswer() {

    if (
        sentenceCompleted ||
        activityCompleted
    ) {
        return;
    }

    if (draggedItem) {
        cancelCurrentDrag();
    }

    const words = Array.from(

        answerSentenceElement.querySelectorAll(".word")

    );

    words.forEach(word => {

        wordBankElement.appendChild(word);

    });

    restoreWordBankOrder();

    updateAnswerPlaceholder();

    clearFeedback();

    answerAreaElement.classList.remove(
        "answer-correct",
        "answer-incorrect"
    );
}


/* ==========================================
   Show Hint
========================================== */

function showHint() {

    if (
        sentenceCompleted ||
        activityCompleted ||
        attempts < 2
    ) {
        return;
    }

    const hints =
        currentSentence.hint || [];

    if (!hints.length) {
        return;
    }

    if (!currentQuestionHintUsed) {

        hintsUsed++;

        currentQuestionHintUsed = true;
    }

    clearFeedback();

    feedbackPanel.classList.add(
        "activity-feedback-hint"
    );

    const heading =
        document.createElement("strong");

    heading.className = "hint-heading";

    heading.textContent = "💡 Hint";

    feedbackPanel.appendChild(heading);

    hints.forEach(hint => {

        if (!hint.trim()) {
            return;
        }

        const line =
            document.createElement("p");

        line.className = "hint-line";

        line.textContent = hint;

        feedbackPanel.appendChild(line);

    });
}


/* ==========================================
   Next Sentence
========================================== */

function nextSentence() {

    if (
        !sentenceCompleted ||
        activityCompleted
    ) {
        return;
    }

    currentSentenceIndex++;

    if (
        currentSentenceIndex >=
        gameData.sentences.length
    ) {

        finishActivity();

        return;
    }

    loadSentence(currentSentenceIndex);
}


/* ==========================================
   Feedback
========================================== */

function clearFeedback() {

    feedbackPanel.textContent = "";

    feedbackPanel.classList.remove(

        "activity-feedback-success",

        "activity-feedback-error",

        "activity-feedback-hint"

    );
}


function showFeedback(message, type) {

    clearFeedback();

    feedbackPanel.textContent = message;

    if (type) {

        feedbackPanel.classList.add(
            `activity-feedback-${type}`
        );

    }
}


/* ==========================================
   Progress and Completion
========================================== */

function updateProgress() {

    const total =
        gameData.sentences.length;

    const displayedQuestion =
        Math.min(
            currentSentenceIndex + 1,
            total
        );

    const percentage = Math.round(

        completedQuestions / total * 100

    );

    progressText.textContent =

        activityCompleted

            ? "Activity completed"

            : `Question ${displayedQuestion} of ${total}`;

    scoreValue.textContent =
        `${completedQuestions}/${total}`;

    progressPercentage.textContent =
        `${percentage}% complete`;

    progressFill.style.width =
        `${percentage}%`;

    progressTrack.setAttribute(
        "aria-valuenow",
        percentage
    );
}


/* ==========================================
   Timer
========================================== */

function formatTime(seconds) {

    const hours =
        Math.floor(seconds / 3600);

    const minutes =
        Math.floor((seconds % 3600) / 60);

    const remainingSeconds =
        seconds % 60;

    const formattedMinutes =
        String(minutes).padStart(2, "0");

    const formattedSeconds =
        String(remainingSeconds).padStart(2, "0");

    if (hours > 0) {

        return `${hours}:${formattedMinutes}:${formattedSeconds}`;

    }

    return `${formattedMinutes}:${formattedSeconds}`;
}


function getElapsedTime() {

    if (startTime === null) {
        return 0;
    }

    return Math.floor(

        (Date.now() - startTime) / 1000

    );
}


function updateTimer() {

    timerValue.textContent =
        formatTime(getElapsedTime());
}


function startTimer() {

    stopTimer();

    startTime = Date.now();

    updateTimer();

    timerInterval = setInterval(

        updateTimer,

        1000

    );
}


function stopTimer() {

    if (timerInterval !== null) {

        clearInterval(timerInterval);

        timerInterval = null;
    }
}


/* ==========================================
   Activity Completion
========================================== */

function finishActivity() {

    activityCompleted = true;

    stopTimer();

    updateTimer();

    updateProgress();

    setDragEngineLocked(true);

    const total =
        gameData.sentences.length;

    const accuracy = Math.round(

        firstTryCorrect / total * 100

    );

    document.getElementById(
        "summary-completed"
    ).textContent =
        `${completedQuestions}/${total}`;

    document.getElementById(
        "summary-accuracy"
    ).textContent =
        `${accuracy}%`;

    document.getElementById(
        "summary-time"
    ).textContent =
        formatTime(getElapsedTime());

    document.getElementById(
        "summary-attempts"
    ).textContent =
        totalAttempts;

    document.getElementById(
        "summary-hints"
    ).textContent =
        hintsUsed;

    gameContainer.classList.add("hidden");

    completionPanel.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "auto"
    });

    playAgainButton.focus();
}


/* ==========================================
   Exit Activity
========================================== */

function exitActivity() {

    if (!activityCompleted) {

        const confirmed = window.confirm(

            "Exit this activity? Your current progress will not be saved."

        );

        if (!confirmed) {
            return;
        }
    }

    const parameters =
        new URLSearchParams(window.location.search);

    const returnPath =
        parameters.get("return");

    const fallbackUrl = new URL(

        "../../pages/resource.html?id=RES-00002",

        window.location.href

    );

    if (returnPath) {

        try {

            const returnUrl = new URL(

                returnPath,

                window.location.href

            );

            if (

                returnUrl.origin === fallbackUrl.origin &&

                returnUrl.pathname === fallbackUrl.pathname

            ) {

                window.location.href = returnUrl.href;

                return;
            }

        } catch (error) {

            console.warn("Invalid activity return URL.");

        }
    }

    window.location.href = fallbackUrl.href;
}


/* ==========================================
   Shuffle Word Bank
========================================== */

function shuffle(array) {

    const copy = [...array];

    for (
        let i = copy.length - 1;
        i > 0;
        i--
    ) {

        const j = Math.floor(

            Math.random() * (i + 1)

        );

        [copy[i], copy[j]] =
            [copy[j], copy[i]];

    }

    return copy;
}


/* ==========================================
   Button Events
========================================== */

checkButton.addEventListener(
    "click",
    checkAnswer
);

resetButton.addEventListener(
    "click",
    resetAnswer
);

hintButton.addEventListener(
    "click",
    showHint
);

nextButton.addEventListener(
    "click",
    nextSentence
);

playAgainButton.addEventListener(
    "click",
    startActivity
);

exitButton.addEventListener(
    "click",
    exitActivity
);

completionExitButton.addEventListener(
    "click",
    exitActivity
);


/* ==========================================
   Word Order Change Event
========================================== */

document.addEventListener(

    "wordorderchange",

    () => {

        if (!sentenceCompleted) {

            answerAreaElement.classList.remove(
                "answer-incorrect"
            );

            clearFeedback();
        }
    }
);


/* ==========================================
   Initialise
========================================== */

enableDragEngine();

initialiseActivity();

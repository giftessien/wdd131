
/* =========================================
   DIGITAL SKILLS FOR EVERYONE
   Main JavaScript File
   Author: Akpan Enobong Essien
========================================= */


/* =========================================
   1. FOOTER DATE AND LAST MODIFIED
========================================= */

const currentYear = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent = document.lastModified;
}


/* =========================================
   2. RESPONSIVE NAVIGATION MENU
========================================= */

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuButton.textContent = isOpen ? "✕" : "☰";

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

}


/* =========================================
   3. FEEDBACK FORM
========================================= */

const feedbackForm = document.querySelector("#feedback-form");
const formMessage = document.querySelector("#form-message");

if (feedbackForm && formMessage) {

    feedbackForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const visitorName = document.querySelector("#visitor-name");
        const visitorEmail = document.querySelector("#visitor-email");
        const visitorFeedback = document.querySelector("#visitor-feedback");

        if (!visitorName || !visitorEmail || !visitorFeedback) {
            return;
        }

        const name = visitorName.value.trim();
        const email = visitorEmail.value.trim();
        const feedback = visitorFeedback.value.trim();

        if (name === "" || email === "" || feedback === "") {

            formMessage.textContent = "Please complete all the fields.";

        } else {

            formMessage.textContent =
                `Thank you, ${name}! Your feedback has been received.`;

            feedbackForm.reset();

        }

    });

}


/* =========================================
   4. QUIZ QUESTIONS
========================================= */

const quizQuestions = [

    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        correctAnswer: "Hyper Text Markup Language"
    },

    {
        question: "Which language is used to style a webpage?",
        answers: [
            "HTML",
            "CSS",
            "Python",
            "SQL"
        ],
        correctAnswer: "CSS"
    },

    {
        question: "Which HTML element is used to create a link?",
        answers: [
            "<image>",
            "<link>",
            "<a>",
            "<p>"
        ],
        correctAnswer: "<a>"
    },

    {
        question: "What is the purpose of a strong password?",
        answers: [
            "To make an account look attractive",
            "To protect an account from unauthorized access",
            "To increase internet speed",
            "To create a website"
        ],
        correctAnswer: "To protect an account from unauthorized access"
    },

    {
        question: "What should you do when you receive a suspicious link?",
        answers: [
            "Click it immediately",
            "Share it with friends",
            "Ignore or verify it before opening",
            "Enter your password"
        ],
        correctAnswer: "Ignore or verify it before opening"
    }

];


/* =========================================
   5. QUIZ ELEMENTS
========================================= */

const questionElement = document.querySelector("#question");
const answerButtons = document.querySelector("#answer-buttons");
const nextButton = document.querySelector("#next-button");
const progressElement = document.querySelector("#question-progress");
const resultElement = document.querySelector("#quiz-result");
const bestScoreElement = document.querySelector("#best-score");
const restartButton = document.querySelector("#restart-button");


/* =========================================
   6. QUIZ FUNCTIONALITY
========================================= */

if (
    questionElement &&
    answerButtons &&
    nextButton &&
    progressElement &&
    resultElement &&
    bestScoreElement &&
    restartButton
) {

    let currentQuestionIndex = 0;
    let score = 0;

    /* Display the current question */

    function displayQuestion() {

        const currentQuestion = quizQuestions[currentQuestionIndex];

        questionElement.textContent = currentQuestion.question;

        answerButtons.innerHTML = "";

        resultElement.textContent = "";
        resultElement.style.color = "";

        nextButton.disabled = true;

        progressElement.textContent =
            `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;

        /* Create answer buttons */

        currentQuestion.answers.forEach(function (answer) {

            const button = document.createElement("button");

            button.type = "button";
            button.textContent = answer;
            button.classList.add("answer-button");

            button.addEventListener("click", function () {

                /* Check the selected answer */

                if (answer === currentQuestion.correctAnswer) {

                    score++;

                    resultElement.textContent =
                        "Correct answer! Well done.";

                    resultElement.style.color = "green";

                } else {

                    resultElement.textContent =
                        "Sorry, that is incorrect. Try the next question.";

                    resultElement.style.color = "red";

                }

                /* Disable all answers and show the correct one */

                const allButtons =
                    answerButtons.querySelectorAll("button");

                allButtons.forEach(function (answerButton) {

                    if (
                        answerButton.textContent ===
                        currentQuestion.correctAnswer
                    ) {

                        answerButton.classList.add("correct");

                    } else if (answerButton === button) {

                        answerButton.classList.add("incorrect");

                    }

                    answerButton.disabled = true;

                });

                nextButton.disabled = false;

            });

            answerButtons.appendChild(button);

        });

    }


    /* Move to the next question */

    nextButton.addEventListener("click", function () {

        if (nextButton.disabled) {
            return;
        }

        currentQuestionIndex++;

        if (currentQuestionIndex < quizQuestions.length) {

            displayQuestion();

        } else {

            /* Display final score */

            questionElement.textContent = "Quiz Completed!";

            answerButtons.innerHTML = "";

            progressElement.textContent =
                "You have answered all questions.";

            resultElement.textContent =
                `Your final score is ${score} out of ${quizQuestions.length}.`;

            resultElement.style.color = "green";

            /* Save the best score */

            let bestScore = localStorage.getItem("bestScore");

            if (
                bestScore === null ||
                score > Number(bestScore)
            ) {

                localStorage.setItem("bestScore", score);

                bestScore = score;

            }

            bestScoreElement.textContent =
                `Your best score is ${bestScore} out of ${quizQuestions.length}.`;

            nextButton.hidden = true;

            restartButton.hidden = false;

        }

    });


    /* Restart the quiz */

    restartButton.addEventListener("click", function () {

        currentQuestionIndex = 0;
        score = 0;

        resultElement.textContent = "";
        resultElement.style.color = "";

        const savedBestScore = localStorage.getItem("bestScore");

        bestScoreElement.textContent =
            savedBestScore === null
                ? "No previous score yet."
                : `Your best score is ${savedBestScore} out of ${quizQuestions.length}.`;

        nextButton.hidden = false;
        nextButton.disabled = true;

        restartButton.hidden = true;

        displayQuestion();

    });


    /* Initialize the quiz */

    restartButton.hidden = true;

    nextButton.hidden = false;

    const savedBestScore = localStorage.getItem("bestScore");

    bestScoreElement.textContent =
        savedBestScore === null
            ? "No previous score yet."
            : `Your best score is ${savedBestScore} out of ${quizQuestions.length}.`;

    displayQuestion();

}

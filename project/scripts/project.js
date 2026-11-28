
const currentYear = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent = document.lastModified;
}

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuButton.textContent = isOpen ? "✕" : "☰";

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

}

const feedbackForm = document.querySelector("#feedback-form");
const formMessage = document.querySelector("#form-message");

if (feedbackForm && formMessage) {

    feedbackForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const visitorName =
            document.querySelector("#visitor-name").value.trim();

        const visitorEmail =
            document.querySelector("#visitor-email").value.trim();

        const visitorFeedback =
            document.querySelector("#visitor-feedback").value.trim();

        if (
            visitorName === "" ||
            visitorEmail === "" ||
            visitorFeedback === ""
        ) {

            formMessage.textContent =
                "Please complete all the fields.";

        } else {

            formMessage.textContent =
                `Thank you, ${visitorName}! Your feedback has been received.`;

            feedbackForm.reset();

        }

    });

}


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
    const questionElement = document.querySelector("#question");
    const answerButtons = document.querySelector("#answer-buttons");
    const nextButton = document.querySelector("#next-button");
    const progressElement = document.querySelector("#question-progress");
    const resultElement = document.querySelector("#quiz-result");
    const bestScoreElement = document.querySelector("#best-score");
    const restartButton = document.querySelector("#restart-button");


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

    function displayQuestion() {

        const currentQuestion =
            quizQuestions[currentQuestionIndex];

        questionElement.textContent =
            currentQuestion.question;

        answerButtons.innerHTML = "";

        resultElement.textContent = "";
        resultElement.style.color = "";

        nextButton.disabled = true;

        currentQuestion.answers.forEach(function (answer) {

            const button = document.createElement("button");

            button.textContent = answer;

            button.classList.add("answer-button");

            button.addEventListener("click", function () {

                if (answer === currentQuestion.correctAnswer) {

                    score++;

                    resultElement.textContent =
                        "Correct answer! Well done.";

                    resultElement.style.color = "green";

                    button.classList.add("correct");

                } else {

                    resultElement.textContent =
                        "Sorry, that is incorrect. Try the next question.";

                    resultElement.style.color = "red";

                    button.classList.add("incorrect");

                }

                answerButtons.querySelectorAll("button").forEach(
                    function (btn) {

                        if (
                            btn.textContent ===
                            currentQuestion.correctAnswer
                        ) {

                            btn.classList.add("correct");

                        }

                        btn.disabled = true;

                    }
                );


                nextButton.disabled = false;

            });


            answerButtons.appendChild(button);

        });


        progressElement.textContent =
            `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;

    }

    nextButton.addEventListener("click", function () {

        currentQuestionIndex++;

        if (currentQuestionIndex < quizQuestions.length) {

            displayQuestion();

        } else {

            questionElement.textContent = "Quiz Completed!";

            answerButtons.innerHTML = "";

            progressElement.textContent =
                "You have answered all questions.";

            resultElement.textContent =
                `Your final score is ${score} out of ${quizQuestions.length}.`;

            resultElement.style.color = "green";


            let bestScore =
                localStorage.getItem("bestScore");

            if (
                bestScore === null ||
                score > Number(bestScore)
            ) {

                localStorage.setItem("bestScore", score);

                bestScore = score;

            }

            bestScoreElement.textContent =
                `Your best score is ${bestScore} out of ${quizQuestions.length}.`;

            nextButton.style.display = "none";

            restartButton.hidden = false;

        }
    });

    restartButton.addEventListener("click", function () {

    
        currentQuestionIndex = 0;

        score = 0;

        resultElement.textContent = "";

        resultElement.style.color = "";

        const savedBestScore =
            localStorage.getItem("bestScore");

        bestScoreElement.textContent =
            savedBestScore === null
                ? ""
                : `Your best score is ${savedBestScore} out of ${quizQuestions.length}.`;

        nextButton.style.display = "inline-block";

        nextButton.disabled = true;

        restartButton.hidden = true;

        displayQuestion();


        console.log("Question:", questionElement);
        console.log("Answers:", answerButtons);
        console.log("Next:", nextButton);
        console.log("Progress:", progressElement);
        console.log("Result:", resultElement);
        console.log("Best score:", bestScoreElement);
        console.log("Restart:", restartButton);

    });

    restartButton.hidden = true;

    displayQuestion();

}

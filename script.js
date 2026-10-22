
const questions = [
    {
        question: "What is HTML?",
        options: [
            "Programming Language",
            "Markup Language",
            "Database",
            "Operating System"
        ],
        correct: 1
    },
    {
        question: "What is CSS used for?",
        options: [
            "Designing and styling web pages",
            "Creating database",
            "Running server",
            "Making hardware"
        ],
        correct: 0
    },
    {
        question: "What is Programming?",
        options: [
            "Writing instructions for computer",
            "Playing games",
            "Using internet",
            "Watching videos"
        ],
        correct: 0
    },
    {
        question: "What is JavaScript?",
        options: [
            "Styling language",
            "Markup language",
            "Programming language",
            "Database tool"
        ],
        correct: 2
    },
    {
        question: "How many variable declaration keywords are commonly used in JavaScript?",
        options: [
            "1",
            "2",
            "3",
            "4"
        ],
        correct: 2
    },
    {
        question: "What is the full form of DSA?",
        options: [
            "Data System Analysis",
            "Data Structures and Algorithms",
            "Digital Software Application",
            "Data Science Area"
        ],
        correct: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

// Start quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answered = false;

    document.getElementById("startScreen").hidden = true;
    document.getElementById("quizScreen").hidden = false;

    showQuestion();
}

// Display current question
function showQuestion() {
    answered = false;

    const questionObj = questions[currentQuestionIndex];
    const questionNumber = currentQuestionIndex + 1;
    const totalQuestions = questions.length;

    document.getElementById("questionText").innerText =
        questionObj.question;

    document.getElementById("questionCounter").innerText =
        `Question ${questionNumber} of ${totalQuestions}`;

    document.getElementById("progressBar").style.width =
        `${(currentQuestionIndex / totalQuestions) * 100}%`;

    document.getElementById("progressTrack").setAttribute(
        "aria-valuenow",
        currentQuestionIndex
    );

    document.getElementById("answeredCount").innerText =
        `${currentQuestionIndex} answered`;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    questionObj.options.forEach(function(option, index) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "option-btn";

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.innerText = String.fromCharCode(65 + index);

        const optionText = document.createElement("span");
        optionText.innerText = option;

        button.appendChild(letter);
        button.appendChild(optionText);

        button.onclick = function() {
            checkAnswer(index, button);
        };

        optionsDiv.appendChild(button);
    });
}

// Check selected answer
function checkAnswer(selectedIndex, selectedButton) {
    // Prevent answering the same question multiple times
    if (answered) {
        return;
    }

    answered = true;

    const questionObj = questions[currentQuestionIndex];
    const allButtons = document.querySelectorAll(".option-btn");

    allButtons.forEach(function(button) {
        button.disabled = true;
    });

    if (selectedIndex === questionObj.correct) {
        score++;
        selectedButton.classList.add("correct");
    } else {
        selectedButton.classList.add("incorrect");

        // Highlight the correct answer
        allButtons[questionObj.correct].classList.add("correct");
    }

    document.getElementById("answeredCount").innerText =
        `${currentQuestionIndex + 1} answered`;

    // Briefly show answer feedback before moving on
    window.setTimeout(function() {
        currentQuestionIndex++;

        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            finishQuiz();
        }
    }, 700);
}

// Finish quiz and open results page
function finishQuiz() {
    window.location.href =
        `results.html?score=${score}&total=${questions.length}`;
}

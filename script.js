// question array

let questions = [
  { question: "What is HTML?",
    options: [
      "Programming Language",
      "Markup Language",
      "Database",
      "Operating System"
    ],
    correct: 0
  },

  { question: "What is CSS used for?",
    options: [
      "Designing and styling web pages",
      "Creating database",
      "Running server",
      "Making hardware"
    ],
    correct: 0
  },

  { question: "What is Programming?",
    options: [
      "Writing instructions for computer",
      "Playing games",
      "Using internet",
      "Watching videos"
    ],
    correct: 0
  },

  { question: "What is JavaScript?",
    options: [
      "Styling language",
      "Markup language",
      "Programming language",
      "Database tool"
    ],
    correct: 2
  },

  { question: "How many variable keywords are there in JavaScript?",
    options: [
      "1",
      "2",
      "3",
      "4"
    ],
    correct: 2
  },

  { question: "What is the full form of DSA?",
    options: [
      "Data System Analysis",
      "Data Structure and Algorithm",
      "Digital Software Application",
      "Data Science Area"
    ],
    correct: 1
  }
];

let currentQuestionIndex = 0;
let score = 0;

// Start Quiz

function startQuiz() {

    // Welcome title hide
    document.getElementById("mainTitle").style.display = "none";

    // Start button hide
    document.getElementById("startScreen").style.display = "none";

    // Quiz show
    document.getElementById("quizScreen").style.display = "block";

    showQuestion();
}
// Show Question

function showQuestion() {
    let questionObj = questions[currentQuestionIndex];
    
    document.getElementById("questionText").innerText = questionObj.question;
    
    let optionsDiv = document.getElementById("options");
    
    optionsDiv.innerHTML = "";

    questionObj.options.forEach(function(option) {
        let button = document.createElement("button");

        button.innerText = option;

        button.onclick = function() {
            checkAnswer(option);
        };

        optionsDiv.appendChild(button);

        optionsDiv.appendChild(document.createElement("br"));
    });

}

//show answer

function checkAnswer(selectedOption) {

  let correctIndex = questions[currentQuestionIndex].correct;

  let correctOption = questions[currentQuestionIndex].options[correctIndex];

  if (selectedOption === correctOption) {
    score++;
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  }
  else {
    window.location.href = "results.html?score=" + score + "&total=" + questions.length;
  }
 
}        

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "Hyperlink and Text Markup Language",
      "Home Tool Markup Language",
      "HyperText Markdown Language"
    ],
    answer: 0
  },
  {
    question: "Which CSS property is used to change the text color?",
    options: ["font-color", "text-color", "color", "font-style"],
    answer: 2
  },
  {
    question: "Which JavaScript method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0
  },
  {
    question: "What does 'responsive' in web design refer to?",
    options: [
      "Designing for different devices and screen sizes",
      "Making websites load faster",
      "Adding animations to websites",
      "Improving SEO rankings"
    ],
    answer: 0
  },
  {
    question: "Which HTML tag is used to insert an image?",
    options: ["<img>", "<picture>", "<image>", "<src>"],
    answer: 0
  }
];

let currentQuestion = 0;
let answers = Array(questions.length).fill(null);

const questionDiv = document.getElementById('question-section');
const optionsDiv = document.getElementById('options');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const resultDiv = document.getElementById('result');

function loadQuestion() {
  questionDiv.innerHTML = '';
  optionsDiv.innerHTML = '';
  resultDiv.style.display = 'none';

  const q = questions[currentQuestion];

  const qText = document.createElement('div');
  qText.className = 'question';
  qText.innerText = `Q${currentQuestion + 1}: ${q.question}`;
  questionDiv.appendChild(qText);

  q.options.forEach((opt, index) => {
    const optDiv = document.createElement('div');
    optDiv.className = 'option';

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'answer';
    radio.id = `opt${index}`;
    radio.value = index;
    if (answers[currentQuestion] === index) {
      radio.checked = true;
    }

    radio.onclick = () => {
      answers[currentQuestion] = index;
    };

    const label = document.createElement('label');
    label.htmlFor = `opt${index}`;
    label.innerText = opt;

    optDiv.appendChild(radio);
    optDiv.appendChild(label);
    optionsDiv.appendChild(optDiv);
  });

  prevBtn.disabled = currentQuestion === 0;
  nextBtn.innerText = currentQuestion === questions.length - 1 ? 'Finish' : 'Next';
}

function nextQuestion() {
  if (answers[currentQuestion] === null) {
    alert('Please select an answer before proceeding.');
    return;
  }
  if (currentQuestion < questions.length -1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResults();
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
}

function showResults() {
  let score = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.answer) score++;
  });
  const percent = Math.round((score / questions.length) * 100);
  resultDiv.innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>You scored ${score} out of ${questions.length}.</p>
    <p>Percentage: ${percent}%</p>
  `;
  resultDiv.style.display = 'block';
  document.getElementById('next-btn').disabled = true;
  prevBtn.disabled = true;
}

loadQuestion();

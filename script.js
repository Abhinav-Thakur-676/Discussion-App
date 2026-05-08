const questionForm = document.getElementById("questionForm");
const questionList = document.getElementById("questionList");
const rightPane = document.getElementById("rightPane");

let questions = JSON.parse(localStorage.getItem("questions")) || [];

/* SAVE */

function saveQuestions(){
  localStorage.setItem(
    "questions",
    JSON.stringify(questions)
  );
}

/* LOAD QUESTIONS */

function loadQuestions(){

  questionList.innerHTML = "";

  questions.forEach((q, index) => {

    const div = document.createElement("div");

    div.classList.add("question-box");

    div.innerHTML = `
      <h3>${q.title}</h3>
      <p>${q.question}</p>
    `;

    div.addEventListener("click", () => {
      showQuestion(index);
    });

    questionList.appendChild(div);
  });
}

/* ADD QUESTION */

questionForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const title = document
    .getElementById("title")
    .value
    .trim();

  const question = document
    .getElementById("question")
    .value
    .trim();

  questions.push({
    title,
    question,
    responses:[]
  });

  saveQuestions();
  loadQuestions();

  questionForm.reset();
});

/* SHOW QUESTION */

function showQuestion(index){

  const q = questions[index];

  rightPane.innerHTML = `

    <h2>Question</h2>

    <div class="question-box">
      <h3>${q.title}</h3>
      <p>${q.question}</p>
    </div>

    <button class="resolve-btn" onclick="resolveQuestion(${index})">
      Resolve
    </button>

    <h2 style="margin-top:20px;">Responses</h2>

    <div id="responses">

      ${
        q.responses.map(r => `
          <div class="response-box">
            <h4>${r.name}</h4>
            <p>${r.comment}</p>
          </div>
        `).join("")
      }

    </div>

    <h2 style="margin-top:20px;">Add Response</h2>

    <form id="responseForm">

      <input
        type="text"
        id="name"
        placeholder="Name"
        required
      >

      <textarea
        id="comment"
        placeholder="Comment"
        required
      ></textarea>

      <button type="submit">Submit</button>

    </form>
  `;

  /* RESPONSE FORM */

  const responseForm =
    document.getElementById("responseForm");

  responseForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document
      .getElementById("name")
      .value
      .trim();

    const comment = document
      .getElementById("comment")
      .value
      .trim();

    q.responses.push({
      name,
      comment
    });

    saveQuestions();

    showQuestion(index);
  });
}

/* RESOLVE */

function resolveQuestion(index){

  questions.splice(index, 1);

  saveQuestions();

  loadQuestions();

  rightPane.innerHTML = `

    <h2>Ask Question</h2>

    <form id="questionForm">

      <input
        type="text"
        id="title"
        placeholder="Title"
        required
      >

      <textarea
        id="question"
        placeholder="Your Question"
        required
      ></textarea>

      <button type="submit">Submit</button>

    </form>
  `;

  /* REATTACH EVENT */

  document
    .getElementById("questionForm")
    .addEventListener("submit", addNewQuestion);
}

/* EXTRA FUNCTION */

function addNewQuestion(e){

  e.preventDefault();

  const title =
    document.getElementById("title").value.trim();

  const question =
    document.getElementById("question").value.trim();

  questions.push({
    title,
    question,
    responses:[]
  });

  saveQuestions();
  loadQuestions();

  e.target.reset();
}

/* INITIAL LOAD */

loadQuestions();
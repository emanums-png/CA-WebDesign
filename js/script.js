//EM - Did you know, index.html

// Object, stores the list of content.
const facts = ["36% of young people in Europe say they are in constant online contact with their friends (WHO Europe, 2024).",
 "Nearly one third (31%) of adults globally, approximately 1.8 billion people, did not meet the recommended level of physical activity in 2022 (WHO, 2024).",
 "Adults need 7 to 9 hours of sleep per night (HSE)."
];

let currentFact = 0;

const didYouKnowText = document.getElementById("fact-text");
const didYouKnowButton = document.getElementById("fact-btn");

function showNextFact(){
	currentFact++;
	currentFact = currentFact % facts.length; //Modulo restart from the first question.
	didYouKnowText.textContent = facts[currentFact];
}

if (didYouKnowButton) {
	didYouKnowButton.addEventListener("click", showNextFact);
}

// Matheus Andrioti - Warning for external links (sleep and mentalHealth)
if (document.querySelector(".MA_title")) {
	const pageLinks = document.querySelectorAll("main a");

	pageLinks.forEach(function (link) {
		//If the link is from another site
		if (link.hostname !== window.location.hostname) {
			//For security in the new tab
			link.setAttribute("rel", "noopener noreferrer");

			//Asks before leaving
			link.addEventListener("click", function (event) {
				if (!confirm('You will be redirected to an external website. Do you want to continue?')) {
					event.preventDefault();
				}
			});
		}
	});
}

// Matheus Andrioti - Mood Check form (mentalHealth)
const moodForm = document.getElementById("MA_moodForm");
const moodSelect = document.getElementById("MA_moodSelect");
const moodResult = document.getElementById("MA_moodResult");

//So it doesn't give an error on sleep page
if (moodForm) {
	//localStorage remembers the last mood
	const savedMood = localStorage.getItem("MA_mood");
	if (savedMood) {
		moodSelect.value = savedMood;
	}

	moodForm.addEventListener("submit", function (event) {
		//Without this the page reloads
		event.preventDefault();

		//If nothing was picked
		if (moodSelect.value === "") {
			moodSelect.classList.add("is-invalid");
			moodResult.classList.add("d-none");
			return;
		}

		moodSelect.classList.remove("is-invalid");

		localStorage.setItem("MA_mood", moodSelect.value);

		//Different tip for each mood
		if (moodSelect.value === "great") {
			moodResult.textContent = "Great to hear! Keep active with hobbies and activities you like.";
		} else if (moodSelect.value === "okay") {
			moodResult.textContent = "Try to learn something new today, it can boost your confidence.";
		} else if (moodSelect.value === "stressed") {
			moodResult.textContent = "Pay attention to the present and get a good amount of sleep.";
		} else if (moodSelect.value === "sad") {
			moodResult.textContent = "Speak freely about how you feel. Talk with someone you can trust.";
		}

		moodResult.classList.remove("d-none");
	});
}

//CF - external link buttons

document.querySelectorAll('.external-link').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var ok = confirm('You will be redirected to another website. Do you want to continue?');
    if (!ok) {
      e.preventDefault(); // cancels the click and the users stays on the page
    }
  });
});

//Tawany Araujo - Alert boxes when opening an external link - Activity page and Health System

document.addEventListener('DOMContentLoaded', function () {

  // For all anchor tags (Activity + Health System pages)
  const myLinks = document.querySelectorAll('.main-content6 a, .container6 a, .main-content7 a, .section7 a, .finder8 a, .section7b a');

  console.log('Links found:', myLinks.length);

  // Each time a link is found
  myLinks.forEach(function (link) {

    // For all external links
    const isExternal = link.hostname !== window.location.hostname;

    // Ignores our own links
    if (!isExternal) return;

    // Display the alert
    link.addEventListener('click', function () {
      alert('You are leaving this website and going to: ' + link.hostname);
    });
  });
});


//EM - Quiz, ScreenTime
// INNOVATION: an array of objects.
// Each object stores one question, its 3 options and the correct answer.
const quizQuestions = [
	{
		question: "What is the 20-20-20 rule for your eyes?",
		options: ["Use the screen for 20 minutes and rest for 20 minutes",
		 "Every 20 minutes, look at something about 6 metres away for 20 seconds",
		  "Keep the screen 20 centimetres away from your eyes"],
		answer: "b"
	},
	{
		question: "How long before going to sleep is it recommended to stop using screens?",
		options: ["5 minutes", "About 1 hour", "There is no need to stop"],
		answer: "b"
	},
	{
		question: "Which habit helps you have a healthier relationship with your phone?",
		options: ["Checking your phone as soon as you wake up", "Leaving notifications on all night", "Keeping your phone out of the bedroom at night"],
		answer: "c"
	}

];

let currentQuestion = 0;
let quizScore = 0;

// The button has 3 modes: Check answer, Next question and Restart quiz.
// These two variables tell the code which mode it is in.
let quizAnswered = false;
let quizFinished = false;

const quizQuestion = document.getElementById("quiz-question");
const quizLabelA = document.getElementById("labelA");
const quizLabelB = document.getElementById("labelB");
const quizLabelC = document.getElementById("labelC");
const quizButton = document.getElementById("check-btn");
const quizFeedback = document.getElementById("quiz-feedback");

// Shows the current question and its three options on the page
function showQuestion() {
	const current = quizQuestions[currentQuestion];
	quizQuestion.textContent = current.question;
	quizLabelA.textContent = current.options[0];
	quizLabelB.textContent = current.options[1];
	quizLabelC.textContent = current.options[2];
}

// Check all the conditions in the answer, then call another function based on the answer's outcome,
// such as restartQuiz or nextQuestion.
function checkAnswer(){
	if (quizFinished) {
		restartQuiz();
		return;
	}

	if (quizAnswered){
		nextQuestion();
		return;
	}

	const selected = document.querySelector('input[name="answer"]:checked');

	if (!selected) {
		quizFeedback.textContent = "Please choose an answer.";
		return;
	}

	const current = quizQuestions[currentQuestion];

	if (selected.value === current.answer) {
		quizFeedback.textContent = "Correct!";
		quizScore++;
	} else {
		quizFeedback.textContent = "Not quite.";
	}

	quizAnswered = true;
	quizButton.textContent = "Next question";
}

// Moves to the next question and track whether the quiz is finished.
function nextQuestion() {
	currentQuestion++;
	if (currentQuestion === quizQuestions.length){
		quizFeedback.textContent = "You got " + quizScore + " out of " + quizQuestions.length + ".";
		quizFinished = true;
		quizButton.textContent = "Restart quiz";
		return;
	}
	quizAnswered = false;
	quizButton.textContent = "Check answer";
	quizFeedback.textContent = "";
	const selected = document.querySelector('input[name="answer"]:checked');
	if (selected){
		selected.checked = false;
	}
	showQuestion();
}

//Resets all the variables and the button text to the start, then calls showQuestion.
function restartQuiz() {
	currentQuestion = 0;
	quizScore = 0;
	quizAnswered = false;
	quizFinished = false;
	quizButton.textContent = "Check answer";
	quizFeedback.textContent = "";
	const selected = document.querySelector('input[name="answer"]:checked');
	if (selected){
		selected.checked = false;
	}
	showQuestion();

}
//If the quiz exists on this page, shows the first question and calls checkAnswer when the button is clicked.
if (quizButton && quizQuestion){
	showQuestion();
	quizButton.addEventListener("click", checkAnswer);
}

//CF - responsive quiz

if (document.getElementById("actionBtn") && !document.querySelector(".quiz6")) {
	
  const questions   = document.querySelectorAll('.quiz-question');
  const actionBtn   = document.getElementById('actionBtn');
  const restartBtn  = document.getElementById('restartBtn');
  const warning     = document.getElementById('warning');
  const result      = document.getElementById('result');
  const progressBar = document.getElementById('progressBar');
  const progressTxt = document.getElementById('progressText');
  const counter     = document.getElementById('questionCounter');
  const progressEl  = progressBar.parentElement;

  const total = questions.length;
  let current  = 0;
  let score    = 0;
  let answered = false; // true after clicking in submit 

  function updateProgress(done) {
    const percent = Math.round((done / total) * 100);
    progressBar.style.width = percent + '%';
    progressTxt.textContent = percent + '%';
    progressEl.setAttribute('aria-valuenow', percent);
  }

  actionBtn.addEventListener('click', () => {
    const question = questions[current];

    // 1) check answer
    if (!answered) {
      const selected = question.querySelector('input:checked');

      if (!selected) {
        warning.classList.remove('d-none');
        return;
      }
      warning.classList.add('d-none');

      const correct = question.querySelector('input[data-correct="true"]');

      // correct option stays green
      correct.nextElementSibling.classList.add('bg-success', 'text-white', 'rounded', 'px-2');

      if (selected === correct) {
        score++;
      } else {
        // correct option stays red
        selected.nextElementSibling.classList.add('bg-danger', 'text-white', 'rounded', 'px-2');
      }

      // locks this question's options
      question.querySelectorAll('input').forEach(input => input.disabled = true);

      answered = true;
      updateProgress(current + 1);
      actionBtn.textContent = (current === total - 1) ? 'Finish' : 'Next';
      return;
    }

    // 2) restart or finish options and displays results
    if (current < total - 1) {
      question.classList.add('d-none');
      current++;
      questions[current].classList.remove('d-none');
      counter.textContent = `Question ${current + 1} of ${total}`;
      answered = false;
      actionBtn.textContent = 'Submit';
    } else {
      question.classList.add('d-none');
      result.textContent = `You got ${score} out of ${total} questions right!`;
      result.classList.remove('d-none');
      counter.textContent = 'Quiz finished';
      actionBtn.classList.add('d-none');
      restartBtn.classList.remove('d-none');
    }
  });

  restartBtn.addEventListener('click', () => location.reload());
}

// Tawany Araujo - Quiz for Activity page
document.addEventListener("DOMContentLoaded", () => {
  const quiz = document.querySelector(".quiz6");
  if (!quiz) return;

  const questions  = quiz.querySelectorAll(".quiz-question");
  const actionBtn  = quiz.querySelector("#actionBtn");
  const restartBtn = quiz.querySelector("#restartBtn");
  const warning    = quiz.querySelector("#warning");
  const feedback   = quiz.querySelector("#quiz-feedback");
  const result     = quiz.querySelector("#result");
  const counter    = quiz.querySelector("#questionCounter");

  if (!actionBtn || questions.length === 0) return;

  const total = questions.length;
  let current  = 0;
  let score    = 0;
  let answered = false;

  actionBtn.addEventListener("click", (event) => {
    event.stopImmediatePropagation();

    const question = questions[current];

    // 1) Verify answer
    if (!answered) {
      const selected = question.querySelector("input:checked");

      if (!selected) {
        if (warning) warning.classList.remove("d-none");
        if (feedback) feedback.textContent = "Please choose an answer.";
        return;
      }

      if (warning) warning.classList.add("d-none");

      const correct = question.querySelector('input[data-correct="true"]');

      if (selected === correct) {
        score++;
        if (feedback) feedback.textContent = "Correct!";
      } else {
        if (feedback) feedback.textContent = "Not quite.";
      }

      // Block the other options
      question.querySelectorAll("input").forEach((input) => {
        input.disabled = true;
      });

      answered = true;
      actionBtn.textContent = current === total - 1 ? "Finish" : "Next";
      return;
    }

    // 2) Clear feedback and move to next question or end of the quiz
    if (feedback) feedback.textContent = "";

    if (current < total - 1) {
      question.classList.add("d-none");
      current++;
      questions[current].classList.remove("d-none");
      if (counter) counter.textContent = `Question ${current + 1} of ${total}`;
      answered = false;
      actionBtn.textContent = "Submit";
    } else {
      question.classList.add("d-none");
      if (result) {
        result.textContent = `You got ${score} out of ${total} questions right!`;
        result.classList.remove("d-none");
      }
      if (counter) counter.textContent = "Quiz finished";
      actionBtn.classList.add("d-none");
      if (restartBtn) restartBtn.classList.remove("d-none");
    }
  });

  if (restartBtn) {
    restartBtn.addEventListener("click", () => location.reload());
  }
});


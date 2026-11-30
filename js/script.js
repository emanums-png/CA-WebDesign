//EM - Did you know, index.html

const facts = ["36% of young people in Europe say they are in constant online contact with their friends (WHO Europe, 2024).",
 "Nearly one third (31%) of adults globally, approximately 1.8 billion people, did not meet the recommended level of physical activity in 2022 (WHO, 2024).",
 "Adults need 7 to 9 hours of sleep per night (HSE)."
];

let currentFact = 0;

const didYouKnowText = document.getElementById("fact-text");
const didYouKnowButton = document.getElementById("fact-btn");

function showNextFact(){
	currentFact++;
	currentFact = currentFact % facts.length;
	didYouKnowText.textContent = facts[currentFact];
}

if (didYouKnowButton) {
	didYouKnowButton.addEventListener("click", showNextFact);
}


//MA - Warning for external links (sleep and mentalHealth)
// INNOVATION: JS finds the external links by itself
// It checks if the link goes to another website

// Only runs on MA's pages
if (document.querySelector(".MA_title")) {
	const pageLinks = document.querySelectorAll("main a");

	pageLinks.forEach(function (link) {
		// External link = different website
		if (link.hostname !== window.location.hostname) {
			// Makes the new tab safer
			link.setAttribute("rel", "noopener noreferrer");

			// Asks before leaving
			link.addEventListener("click", function (event) {
				if (!confirm('You will be redirected to an external website. Do you want to continue?')) {
					event.preventDefault();
				}
			});
		}
	});
}

//MA - Mood Check form (mentalHealth)

const moodForm = document.getElementById("MA_moodForm");
const moodSelect = document.getElementById("MA_moodSelect");
const moodResult = document.getElementById("MA_moodResult");

// Only runs if the form exists
if (moodForm) {

	// INNOVATION: remembers the last mood with localStorage
	const savedMood = localStorage.getItem("MA_mood");
	if (savedMood) {
		moodSelect.value = savedMood;
	}

	moodForm.addEventListener("submit", function (event) {
		// Stops the page from reloading
		event.preventDefault();

		// Nothing chosen = show error
		if (moodSelect.value === "") {
			moodSelect.classList.add("is-invalid");
			moodResult.classList.add("d-none");
			return;
		}

		// Removes the error
		moodSelect.classList.remove("is-invalid");

		// INNOVATION: saves the mood
		localStorage.setItem("MA_mood", moodSelect.value);

		// Shows a tip for each mood
		if (moodSelect.value === "great") {
			moodResult.textContent = "Great to hear! Keep active with hobbies and activities you like.";
		} else if (moodSelect.value === "okay") {
			moodResult.textContent = "Try to learn something new today, it can boost your confidence.";
		} else if (moodSelect.value === "stressed") {
			moodResult.textContent = "Pay attention to the present and get a good amount of sleep.";
		} else if (moodSelect.value === "sad") {
			moodResult.textContent = "Speak freely about how you feel. Talk with someone you can trust.";
		}

		// Shows the tip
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

//CF - responsive quiz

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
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


//MA - Confirm box for external links, sleep.html and mentalHealth.html

function confirmRedirect() {
	return confirm('You will be redirected to an external website. Do you want to continue?');
}

//MA - Mood Check form, mentalHealth.html

const moodForm = document.getElementById("MA_moodForm");
const moodSelect = document.getElementById("MA_moodSelect");
const moodResult = document.getElementById("MA_moodResult");

// One tip for each mood, based on the Tips for Mental Well-Being list
const moodTips = {
	great: "Great to hear! Keep active with hobbies and activities you like.",
	okay: "Try to learn something new today, it can boost your confidence.",
	stressed: "Pay attention to the present and get a good amount of sleep.",
	sad: "Speak freely about how you feel. Talk with someone you can trust."
};

// Only runs on the page that has the form
if (moodForm) {
	moodForm.addEventListener("submit", function (event) {
		// Stops the page from reloading
		event.preventDefault();

		// If nothing was chosen, show the Bootstrap error message
		if (!moodForm.checkValidity()) {
			moodForm.classList.add("was-validated");
			moodResult.classList.add("d-none");
			return;
		}

		// Valid answer: remove the error style and show the tip
		moodForm.classList.remove("was-validated");
		moodResult.textContent = moodTips[moodSelect.value];
		moodResult.classList.remove("d-none");
	});
}
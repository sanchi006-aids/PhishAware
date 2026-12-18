function checkAnswer(answer) {
    const result = document.getElementById("practice-result");

    if (answer === "B") {
        result.textContent =
            "Correct! Example B is suspicious. Its address contains an unusual subdomain and uses HTTP. Always inspect website addresses carefully.";
    } else {
        result.textContent =
            "Not quite! Example B is the suspicious sample. Check the unusual website address and its structure.";
    }
}

const questions = [
    {
        question: "1. What is phishing?",
        options: [
            "A type of online game",
            "A cyberattack that tricks users into sharing information",
            "A computer update"
        ],
        answer: 1
    },
    {
        question: "2. What should you do with an unexpected suspicious link?",
        options: [
            "Click it immediately",
            "Share it with friends",
            "Avoid clicking and verify it"
        ],
        answer: 2
    },
    {
        question: "3. Should you share your OTP with someone?",
        options: [
            "Yes, always",
            "No, never share it",
            "Only with unknown people"
        ],
        answer: 1
    },
    {
        question: "4. What is a warning sign of phishing?",
        options: [
            "Urgent messages asking for personal details",
            "A normal greeting",
            "A trusted offline document"
        ],
        answer: 0
    },
    {
        question: "5. What is one way to improve account security?",
        options: [
            "Use the same password everywhere",
            "Share your password",
            "Enable two-factor authentication"
        ],
        answer: 2
    }
];

const quizContainer = document.getElementById("quiz-questions");

if (quizContainer) {
    questions.forEach((q, index) => {
        const section = document.createElement("div");
        section.className = "question";

        const heading = document.createElement("h3");
        heading.textContent = q.question;
        section.appendChild(heading);

        q.options.forEach((option, optionIndex) => {
            const label = document.createElement("label");
            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = "question" + index;
            radio.value = optionIndex;
            radio.required = true;

            label.appendChild(radio);
            label.appendChild(document.createTextNode(option));
            section.appendChild(label);
        });

        quizContainer.appendChild(section);
    });
}

const quizForm = document.getElementById("quiz-form");

if (quizForm) {
    quizForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let score = 0;

        questions.forEach((q, index) => {
            const selected = document.querySelector(
                'input[name="question' + index + '"]:checked'
            );

            if (selected && Number(selected.value) === q.answer) {
                score++;
            }
        });

        document.getElementById("quiz-result").textContent =
            "Your score: " + score + " out of " + questions.length +
            ". " + (score === questions.length
                ? "Excellent work!"
                : "Good attempt! Review the Learn page and try again.");
    });
}
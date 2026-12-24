
// Homepage search

const searchInput = document.querySelector(
    'input[type="search"]'
);

const searchButton = document.querySelector(
    '.hero button'
);

searchButton.addEventListener("click", function () {

    const experiment = searchInput.value.trim();

    if (experiment === "") {
        alert("Please enter an experiment name.");
    } else {
        alert("Experiment search will be connected to the experiment library.");
    }

});

// Open and close the Science AI Tutor

function toggleAI() {
    const chat = document.getElementById("aiChat");

    if (chat) {
        chat.classList.toggle("active");
    }
}

// Add questions to the chat interface

function sendQuestion() {
    const input = document.getElementById("aiQuestion");
    const messages = document.getElementById("chatMessages");

    if (!input || !messages) return;

    const question = input.value.trim();

    if (question === "") {
        return;
    }

    const studentMessage = document.createElement("p");
    studentMessage.textContent = "You: " + question;

    messages.appendChild(studentMessage);

    const response = document.createElement("p");
    response.textContent =
        "Your question has been received. The AI service will be connected in a later development stage.";

    messages.appendChild(response);

    input.value = "";

    messages.scrollTop = messages.scrollHeight;
}

// Allow Enter key to send a question

document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("aiQuestion");

    if (input) {
        input.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                sendQuestion();
            }
        });
    }
});


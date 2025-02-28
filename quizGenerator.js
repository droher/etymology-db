document.addEventListener("DOMContentLoaded", function () {
    fetch("etymology.json")
        .then(response => response.json())
        .then(data => {
            const quizData = generateQuiz(data);
            displayQuiz(quizData);
        })
        .catch(error => console.error("Error fetching data:", error));
});

function generateQuiz(data) {
    const randomTerms = getRandomTerms(data, 10);
    const wordBank = randomTerms.map(term => term.term);
    const questions = randomTerms.map(term => createQuestion(term));
    return { wordBank, questions };
}

function getRandomTerms(data, count) {
    const shuffled = data.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function createQuestion(term) {
    return `Fill in the blank: The term "${term.term}" is from the language "${term.lang}" and is related to "${term.related_term}".`;
}

function displayQuiz(quizData) {
    const quizContainer = document.getElementById("quiz-container");
    const wordBankContainer = document.getElementById("word-bank");

    wordBankContainer.innerHTML = `<h3>Word Bank</h3><p>${quizData.wordBank.join(", ")}</p>`;

    quizData.questions.forEach((question, index) => {
        const questionElement = document.createElement("div");
        questionElement.classList.add("question");
        questionElement.innerHTML = `<p>${index + 1}. ${question}</p>`;
        quizContainer.appendChild(questionElement);
    });
}

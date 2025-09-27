// 1. Array de Preguntas
const quizQuestions = [
    {
        question: "¿Cuál es la capital de Francia?",
        options: ["Berlín", "Madrid", "París", "Roma"],
        answer: "París"
    },
    {
        question: "¿Qué planeta es conocido como el 'Planeta Rojo'?",
        options: ["Júpiter", "Marte", "Venus", "Saturno"],
        answer: "Marte"
    },
    {
        question: "¿Quién escribió 'Cien años de soledad'?",
        options: ["Mario Vargas Llosa", "Gabriel García Márquez", "Julio Cortázar", "Pablo Neruda"],
        answer: "Gabriel García Márquez"
    }
];

// 2. Variables de estado
let currentQuestionIndex = 0;
let score = 0;
let answered = false; // Bandera para controlar si ya se respondió la pregunta actual

// 3. Referencias a elementos del DOM
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const finalScore = document.getElementById('final-score');
const restartButton = document.getElementById('restart-button');

// 4. Funciones

/** Muestra la pregunta actual y sus opciones. */
function displayQuestion() {
    answered = false;
    nextButton.disabled = true;

    if (currentQuestionIndex < quizQuestions.length) {
        const currentQ = quizQuestions[currentQuestionIndex];
        
        // Actualiza el texto de la pregunta
        questionText.textContent = `Pregunta ${currentQuestionIndex + 1} de ${quizQuestions.length}: ${currentQ.question}`;
        
        // Limpia las opciones anteriores
        optionsContainer.innerHTML = ''; 

        // Crea y añade los botones de opción
        currentQ.options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.classList.add('list-group-item', 'list-group-item-action'); // Clases de Bootstrap
            button.addEventListener('click', () => handleAnswer(option, button));
            optionsContainer.appendChild(button);
        });

    } else {
        // Muestra los resultados si se terminan las preguntas
        showResults();
    }
}

/** Maneja la selección de una respuesta. */
function handleAnswer(selectedOption, selectedButton) {
    if (answered) return; // Si ya se respondió, no hacer nada

    answered = true;
    nextButton.disabled = false;
    const currentQ = quizQuestions[currentQuestionIndex];

    // Desactiva todos los botones después de la selección
    Array.from(optionsContainer.children).forEach(button => {
        button.disabled = true; // Deshabilita para que no puedan cambiar la respuesta
        
        // Resalta la respuesta correcta e incorrecta
        if (button.textContent === currentQ.answer) {
            button.classList.add('correct'); // Clase CSS para respuesta correcta
        } else if (button === selectedButton) {
            button.classList.add('incorrect'); // Clase CSS para respuesta incorrecta
        }
    });

    // Comprueba si la respuesta es correcta
    if (selectedOption === currentQ.answer) {
        score++;
    }
}

/** Pasa a la siguiente pregunta. */
function nextQuestion() {
    currentQuestionIndex++;
    displayQuestion();
}

/** Muestra la pantalla de resultados. */
function showResults() {
    quizContainer.classList.add('d-none'); // Oculta el quiz (clase de Bootstrap)
    resultContainer.classList.remove('d-none'); // Muestra los resultados

    finalScore.textContent = `Has respondido correctamente a ${score} de ${quizQuestions.length} preguntas.`;
}

/** Reinicia el quiz al estado inicial. */
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add('d-none'); // Oculta resultados
    quizContainer.classList.remove('d-none'); // Muestra el quiz
    displayQuestion();
}

// 5. Asignación de Event Listeners
nextButton.addEventListener('click', nextQuestion);
restartButton.addEventListener('click', restartQuiz);

// 6. Inicio del Quiz
document.addEventListener('DOMContentLoaded', displayQuestion); // Muestra la primera pregunta al cargar
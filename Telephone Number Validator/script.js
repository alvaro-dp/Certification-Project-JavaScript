const userInput = document.getElementById('user-input');
const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');
const resultsDiv = document.getElementById('results-div');

// Expresión regular para validar los números de teléfono de EE. UU.
// - ^(1\s?)?: Coincide con el código de país "1" opcional, seguido de un espacio opcional.
// - (\(\d{3}\)|\d{3}): Coincide con un código de área de 3 dígitos, ya sea entre paréntesis o no.
// - [\s\-]? : Coincide con un espacio o un guion opcional.
// - \d{3}: Coincide con los siguientes 3 dígitos.
// - [\s\-]? : Coincide con un espacio o un guion opcional.
// - \d{4}$: Coincide con los últimos 4 dígitos y asegura que sea el final de la cadena.
const phoneRegex = /^(1\s?)?(\(\d{3}\)|\d{3})[\s\-]?(\d{3})[\s\-]?(\d{4})$/;

// Función para validar el número de teléfono
const validateNumber = () => {
    // Obtiene el valor del input, eliminando espacios al inicio y final
    const phoneNumber = userInput.value.trim();

    // Si el input está vacío, muestra una alerta
    if (phoneNumber === '') {
        alert('Please provide a phone number');
        return;
    }

    // Limpia los estilos previos del div de resultados
    resultsDiv.classList.remove('valid', 'invalid');
    resultsDiv.textContent = '';

    // Utiliza el método test() de la Regex para comprobar el número
    if (phoneRegex.test(phoneNumber)) {
        // Si es válido, añade la clase 'valid' y muestra el mensaje
        resultsDiv.textContent = `Valid US number: ${phoneNumber}`;
        resultsDiv.classList.add('valid');
    } else {
        // Si no es válido, añade la clase 'invalid' y muestra el mensaje
        resultsDiv.textContent = `Invalid US number: ${phoneNumber}`;
        resultsDiv.classList.add('invalid');
    }
};

// Función para limpiar los resultados
const clearResults = () => {
    // Borra el contenido del input y del div de resultados
    userInput.value = '';
    resultsDiv.textContent = '';
    resultsDiv.classList.remove('valid', 'invalid');
};

// Añade los "event listeners" a los botones
checkBtn.addEventListener('click', validateNumber);
clearBtn.addEventListener('click', clearResults);

// También permite validar al presionar "Enter" en el campo de entrada
userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        validateNumber();
    }
});
function appendToDisplay(value) {
    document.getElementById('display').value += value;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function calculateResult() {
    const display = document.getElementById('display');
    const expr = display.value;

    const match = expr.match(/^(\d+)([+\-*\/])(\d+)$/);
    if (!match) return;

    const a = Number(match[1]);
    const operator = match[2];
    const b = Number(match[3]);

    if (operator === '/' && b === 0) {
        display.value = 'Division by zero is not allowed';
        return;
    }

    let result;
    switch (operator) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/': result = a / b; break;
    }
    display.value = result;
}
    // alternative: utiliser eval(expr) pour évaluer directement l'expression

    //regex: ^ : Début de la chaîne (aucun caractère avant).
    //(\d+) : Premier groupe - Un ou plusieurs chiffres (\d+ = [0-9]+), capturé comme a.
    //([+\-*\/]) : Deuxième groupe - Un opérateur exact parmi +, -, *, / (échappés pour * et /).
    //(\d+) : Troisième groupe - Un ou plusieurs chiffres, capturé comme b.
    //$ : Fin de la chaîne (rien après).
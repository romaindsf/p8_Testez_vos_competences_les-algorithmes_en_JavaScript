function convertToBinary() {
    const input = document.getElementById('decimalInput').value;
    const result = document.getElementById('binaryResult');

    const num = Number(input);

    // est un nombre entier valide?
    if (!input || isNaN(num) || !Number.isInteger(num)) {
        result.textContent = '';
        return;
    }

    if (num === 0) {
        result.textContent = '0';
        return;
    }

    let remainders = [];
    let n = num;
    //repete: divise le nombre par 2
    while (n > 0) {
        remainders.push(n % 2);  //stocke le reste
        n = Math.floor(n / 2);
    }

    // Affiche les restes
    let binary = '';
    for (let i = remainders.length - 1; i >= 0; i--) {
        binary += remainders[i];
    }

    result.textContent = binary;
}


const numberInput = document.getElementById("number-input");
const fromBase = document.getElementById("from-base");
const errorMsg = document.getElementById("error-msg");
const stepsOutput = document.getElementById("steps-output");

numberInput.addEventListener("input", convertNumber);
fromBase.addEventListener("change", convertNumber);


function convertNumber() {

    const number = numberInput.value.trim();
    const base = Number(fromBase.value);

    if (number === "") {
        showResults(0, 0, 0, 0);
        errorMsg.textContent = "";
        stepsOutput.textContent = "Enter a number to see the steps.";
        return;
    }

    const validDigits = {
        2: /^[01]+$/,
        8: /^[0-7]+$/,
        10: /^[0-9]+$/,
        16: /^[0-9a-fA-F]+$/
    };

    if (!validDigits[base].test(number)) {
        errorMsg.textContent = "Invalid number for this base.";
        showResults("-", "-", "-", "-");
        stepsOutput.textContent = "";
        return;
    }

    const decimal = parseInt(number, base);

    if (!Number.isSafeInteger(decimal)) {
        errorMsg.textContent = "The number is too large.";
        showResults("-", "-", "-", "-");
        stepsOutput.textContent = "";
        return;
    }

    errorMsg.textContent = "";

    const binary = decimal.toString(2);
    const octal = decimal.toString(8);
    const hexadecimal = decimal.toString(16).toUpperCase();

    // Display results
    showResults(decimal, binary, octal, hexadecimal);

    let steps = "";

    if (base === 10) {
        steps = "The input is already in decimal: " + decimal;
    } else {

        steps = "Convert to decimal:\n";

        for (let i = 0; i < number.length; i++) {

            const digit = parseInt(number[i], base);
            const power = number.length - 1 - i;
            const value = digit * (base ** power);

            steps += digit + " x " + base + "^" + power + " = " + value + "\n";
        }

        steps += "Decimal result = " + decimal;
    }

    stepsOutput.textContent = steps;
}


function showResults(decimal, binary, octal, hexadecimal) {

    document.getElementById("res-10").textContent = decimal;
    document.getElementById("res-2").textContent = binary;
    document.getElementById("res-8").textContent = octal;
    document.getElementById("res-16").textContent = hexadecimal;

}

let display = document.getElementById("display");
let historyBlock = document.getElementById("history");

function addValue(value) {
    display.value += value;
}

function clearInput() {
    display.value = "";
}

function addHistory(text) {
    let newElement = document.createElement("div");
    newElement.textContent = text;
    historyBlock.append(newElement);
}

function calculate() {
    let expression = display.value;

    let operators = ["+", "-", "*", "/"];
    let operator = "";

    for (let i = 0; i < operators.length; i++) {
        if (expression.includes(operators[i])) {
            operator = operators[i];
            break;
        }
    }

    if (operator === "") {
        addHistory("Ошибка: не выбрано действие");
        return;
    }

    let numbers = expression.split(operator);

    let firstNumber = Number(numbers[0]);
    let secondNumber = Number(numbers[1]);

    let result;

    if (operator === "+") {
        result = firstNumber + secondNumber;
    } else if (operator === "-") {
        result = firstNumber - secondNumber;
    } else if (operator === "*") {
        result = firstNumber * secondNumber;
    } else if (operator === "/") {
        if (secondNumber === 0) {
            addHistory(expression + " = Ошибка: деление на ноль");
            return;
        }

        result = firstNumber / secondNumber;
    }

    addHistory(expression + " = " + result);

    display.value = result;
}
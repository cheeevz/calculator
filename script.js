const numbers = document.querySelectorAll('.number');
numbers.forEach(number => {
    number.addEventListener('click', () => {
        inputNumber(number.value);
        updateScreen(currentNumber);
    });
});
const calculatorScreen = document.querySelector('.calculator-screen')

function updateScreen(button) {
    calculatorScreen.value = button
}

const equal = document.querySelector(".equal-sign")
equal.addEventListener('click', () => {
    calculate()
    updateScreen(currentNumber)
})
const operateButtons = document.querySelectorAll('.operator');
operateButtons.forEach(operateButton => {
    operateButton.addEventListener('click', () => {
        if (operatorSelected != '') {
            calculate();
            updateScreen(currentNumber)
        }
        inputOperator(operateButton.value);
    })
})

const clear = document.querySelector(".all-clear");
clear.addEventListener('click', allClear)

let decimalOn = false;

const decimalBtn = document.querySelector(".decimal");
decimalBtn.addEventListener('click', () => {
    if (decimalOn == false) {
        inputNumber('.');
        decimalOn = true;
    }
})

const undoBtn = document.querySelector(".undo");
undoBtn.addEventListener('click', () => {
    undo();
})
function inputOperator(operator) {
    prevNumber = currentNumber;
    operatorSelected = operator;
    currentNumber = '';
    decimalOn = false;
}

function add(numberOne, numberTwo) {
    return parseFloat(numberOne) + parseFloat(numberTwo);
}
function subtract(numberOne, numberTwo) {
    return parseFloat(numberOne) - parseFloat(numberTwo);
}
function multiply(numberOne, numberTwo) {
    return parseFloat(numberOne) * parseFloat(numberTwo);
}
function divide(numberOne, numberTwo) {
    return parseFloat(numberOne) / parseFloat(numberTwo);
}

let prevNumber = ''
let currentNumber = '0'
let operatorSelected = '';

function inputNumber(input) {
    if (currentNumber === '0') {
        currentNumber = input;
    }
    else if (currentNumber.length<10){ 
        currentNumber += input;
    }
}

function undo() {
    if (currentNumber != null){
    currentNumber = currentNumber.substring(0, currentNumber.length - 1);
    updateScreen(currentNumber)
    }

}
function calculate() {
    let result = 0;
    switch (operatorSelected) {
        case "+":
            result = add(prevNumber, currentNumber);
            break;
        case "-":
            result = subtract(prevNumber, currentNumber);
            break;
        case "*":
            result = multiply(prevNumber, currentNumber);
            break;
        case "/":
            result = divide(prevNumber, currentNumber);
            break;
        default:
            break;
    }
    currentNumber = result;
    operatorSelected = '';
    decimalOn = false;
}

function allClear() {
    prevNumber = '';
    currentNumber = '';
    updateScreen(currentNumber)
}


const VALUES = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "0",
  ".",
  "%",
  "+",
  "-",
  "*",
  "/",
  "Enter",
  "Escape",
  "Backspace",
];

document.addEventListener("keydown", (event) => {
  if (VALUES.includes(event.key)) {
    switch (event.key) {
      case ".":
        if (decimalOn == false) {
        inputNumber('.');
        decimalOn = true;
    }
        break;

      case "+":
        inputOperator("+");
        break;

      case "-":
        inputOperator("-");
        break;

      case "*":
        inputOperator("*");
        break;

      case "/":
        inputOperator("/");
        break;

      case "Enter":
        calculate()
        updateScreen(currentNumber)
        break;

      case "Escape":
        allClear();
        break;

      case "Backspace":
            undo();
        break;

      default:
        inputNumber(event.key);
        break;
    }
  }
  updateScreen(currentNumber);
});

// script.js
let display = document.getElementById("display");

// функция для добавления цифр
function appendNumber(number) {
  display.value += number;
}

// функция для добавления операторов
function appendOperator(operator) {
  display.value += operator;
}

// функция для очистки экрана
function clearDisplay() {
    display.value = ''
 
}

// функция для вычисления результата
function calculate() {
    display.value = eval(display.value)


  try {
    display.value = eval(display.value)
  } catch(error) {
    display.value = 'Ошибка!'
  }
 }
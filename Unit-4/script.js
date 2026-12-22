// Har operation ka alag function
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
}

// Inputs padho, operation chalao, result dikhao
function calculate(operation) {
  const x = document.getElementById("a").value;
  const y = document.getElementById("b").value;
  const result = document.getElementById("result");
  if (x === "" || y === "") {
    result.textContent = "Please enter both numbers";
    return;
  }
  result.textContent = "Result: " + operation(Number(x), Number(y));
}

document.getElementById("add").addEventListener("click", () => calculate(add));
document.getElementById("sub").addEventListener("click", () => calculate(subtract));
document.getElementById("mul").addEventListener("click", () => calculate(multiply));
document.getElementById("div").addEventListener("click", () => calculate(divide));

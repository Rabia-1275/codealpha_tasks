const inputBox = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");

let expression = "";

// Add click listeners for all buttons with data-value
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");
    handleInput(value);
  });
});

function handleInput(value) {
  if (value === "AC") {
    expression = "";
  } else if (value === "DEL") {
    expression = expression.slice(0, -1);
  } else if (value === "=") {
    try {
      expression = eval(expression).toString();
    } catch {
      expression = "Error";
    }
  } else {
    if (expression === "Error") expression = "";
    expression += value;
  }
  inputBox.value = expression;
}

// Keyboard support
document.addEventListener("keydown", (e) => {
  const validKeys = "0123456789+-*/%.";

  if (validKeys.includes(e.key)) {
    handleInput(e.key);
  } else if (e.key === "Enter") {
    handleInput("=");
  } else if (e.key === "Backspace") {
    handleInput("DEL");
  } else if (e.key.toLowerCase() === "c") {
    handleInput("AC");
  }
});

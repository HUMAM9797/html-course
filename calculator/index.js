const tempDisplay = document.querySelector("#temp");
const resultDisplay = document.querySelector("#result");
const historyParent = document.querySelector("ul");

const historyList = [];
const operations = ["+", "-", "/", "*", "%"];
let tempInput = "0";

const calcResults = (saveToHistory) => {
  const lastInput = tempInput[tempInput.length - 1];

  if (operations.includes(lastInput)) {
    return;
  }

  // Add to the history list
  if (saveToHistory) {
    historyList.push(tempInput);
    console.log(historyList);

    historyParent.innerHTML = "";
    historyList.forEach((item) => {
      const li = document.createElement("li");

      li.innerHTML = ` <div class="p-5 pb-0 text-white/50 text-right text-3xl">
    ${item}
                    </div>`;

      historyParent.appendChild(li);
    });
  }

  try {
    resultDisplay.textContent = eval(tempInput.replace(/x/g, "*"));
  } catch (error) {
    resultDisplay.textContent = "Error";
  }
};

// Rerender function
const _reRender = () => {
  tempDisplay.textContent = tempInput;
  calcResults();
};

// Rerender by default
_reRender();

const handleButtonPress = (input) => {
  const isOperationPressed = operations.includes(input);
  const isEmptyOutput = resultDisplay.innerHTML === "0";
  const displayText = tempDisplay.innerText;

  if (displayText === "0" && !isOperationPressed) {
    tempInput = input;
    _reRender();
    return;
  }

  if (isOperationPressed && !isEmptyOutput) {
    tempInput = resultDisplay.innerText + input;
    _reRender();
    return;
  }

  tempInput = displayText + input;
  _reRender();
};

const scrollable = document.querySelector("#scrollable");

function scrollToBottom() {
  scrollable.scrollTop = scrollable.scrollHeight;
}

// Scroll once on page load
scrollToBottom();

// Scroll every time content changes
const observer = new MutationObserver(scrollToBottom);
observer.observe(scrollable, { childList: true, subtree: true });

const handleBackspace = () => {
  if (tempInput.length === 1) {
    tempInput = "0";
  } else {
    tempInput = tempInput.slice(0, -1);
  }
  _reRender();
};

const handleClearAll = () => {
  tempInput = "0";
  resultDisplay.textContent = "0";
  tempDisplay.textContent = "0";
  _reRender();
};

const handlePower = () => {
  try {
    const currentValue = parseFloat(resultDisplay.textContent);
    tempInput = String(Math.pow(currentValue, 2));
    _reRender();
  } catch (error) {
    resultDisplay.textContent = "Error";
  }
};

const handleSqrt = () => {
  try {
    const currentValue = parseFloat(resultDisplay.textContent);
    if (currentValue < 0) {
      resultDisplay.textContent = "Error";
      tempInput = "0";
    } else {
      tempInput = String(Math.sqrt(currentValue).toFixed(2));
    }
    _reRender();
  } catch (error) {
    resultDisplay.textContent = "Error";
  }
};

const handlePercentage = () => {
  try {
    const currentValue = parseFloat(resultDisplay.textContent);
    tempInput = String(currentValue / 100);
    _reRender();
  } catch (error) {
    resultDisplay.textContent = "Error";
  }
};

const handleParenthesis = (type) => {
  const displayText = tempDisplay.innerText;
  
  if (type === "(") {
    // Can add opening parenthesis after operators or at start
    const lastChar = displayText[displayText.length - 1];
    if (displayText === "0") {
      tempInput = "(";
    } else if (operations.includes(lastChar) || lastChar === "(") {
      tempInput = displayText + "(";
    }
  } else if (type === ")") {
    // Count parentheses to ensure balance
    const openCount = (displayText.match(/\(/g) || []).length;
    const closeCount = (displayText.match(/\)/g) || []).length;
    
    if (openCount > closeCount && displayText !== "0") {
      tempInput = displayText + ")";
    }
  }
  
  _reRender();
};

const handleDecimal = () => {
  const displayText = tempDisplay.innerText;
  
  // Check if current number already has a decimal
  const parts = displayText.split(/[\+\-\*\/\(\)]/);
  const lastPart = parts[parts.length - 1];
  
  if (!lastPart.includes(".")) {
    if (displayText === "0") {
      tempInput = "0.";
    } else {
      tempInput = displayText + ".";
    }
    _reRender();
  }
};
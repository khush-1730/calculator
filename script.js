const display = document.getElementById("display");

// Display me value add karna
function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }
    display.value += value;
}

// Display clear karna
function clearDisplay() {
    display.value = "";
}

// Last character delete karna
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculation karna
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

// Keyboard Support
document.addEventListener("keydown", function (event) {

    // Numbers
    if (event.key >= "0" && event.key <= "9") {
        appendValue(event.key);
    }

    // Operators
    else if (
        event.key === "+" ||
        event.key === "-" ||
        event.key === "*" ||
        event.key === "/" ||
        event.key === "." ||
        event.key === "(" ||
        event.key === ")"
    ) {
        appendValue(event.key);
    }

    // Enter = Calculate
    else if (event.key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace = Delete Last
    else if (event.key === "Backspace") {
        event.preventDefault();
        deleteLast();
    }

    // Escape = Clear
    else if (event.key === "Escape") {
        clearDisplay();
    }
});
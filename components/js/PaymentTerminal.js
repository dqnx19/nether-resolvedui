import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        .terminal {
    display: flex;
    flex-direction: column;
    gap: 20px;

    padding: 20px;
    background: #1e1f22;
    border-radius: 20px;
    width: fit-content;

    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
    border: 2px solid #2b2d31;
}

/* Display */
.terminal .display {
    background: #ffffff;
    color: #3b82f6;
    width: 250px;
    height: 60px;

    border-radius: 10px;
    font-size: 26px;
    font-weight: bold;

    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 0 15px;

    box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.15);
}

/* Buttons layout */
.terminal .number-buttons,
.terminal .other-buttons,
.terminal .action-buttons {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(3, 1fr);
}

/* Buttons */
.terminal button {
    padding: 14px;
    font-size: 20px;
    font-weight: 600;

    background: #ff7f50;
    border-radius: 12px;
    border: none;
    color: white;

    transition: 0.15s ease;
    cursor: pointer;
}

/* Hover & active */
.terminal button:hover {
    background: #ff956f;
}

.terminal button:active {
    transform: scale(0.95);
}

/* Special buttons */
.terminal .action-buttons button:nth-child(1) {
    background: #ff0000;
}

.terminal .action-buttons button:nth-child(2) {
    background: #cfd300;
}

.terminal .action-buttons button:nth-child(3) {
    background: #00ff00;
}
    `)
}

useStyles();

export class PaymentTerminal {
    constructor(options = {}) {
        const element = document.createElement("div");
        element.className = "terminal";

        const display = document.createElement("div");
        display.className = "display";
        element.appendChild(display);

        const numberButtons = document.createElement("div");
        numberButtons.className = "number-buttons";
        element.appendChild(numberButtons);

        for (let i = 1; i < 10; i++) {
            const button = document.createElement("button");
            button.innerText = i;
            numberButtons.appendChild(button);
        }

        const otherButtons = document.createElement("div");
        otherButtons.className = "other-buttons";
        element.appendChild(otherButtons);

        const dotButton = document.createElement("button");
        dotButton.className = "dot-button";
        dotButton.innerText = ".";
        otherButtons.appendChild(dotButton);

        const zeroButton = document.createElement("button");
        zeroButton.innerText = "0";
        otherButtons.appendChild(zeroButton);

        const removeButton = document.createElement("button");
        removeButton.innerText = "⌫";
        otherButtons.appendChild(removeButton);

        const actionButtons = document.createElement("div");
        actionButtons.className = "action-buttons";
        element.appendChild(actionButtons);

        const cancelButton = document.createElement("button");
        cancelButton.innerText = "CANCEL";
        actionButtons.appendChild(cancelButton);

        const clearButton = document.createElement("button");
        clearButton.innerText = "CLEAR";
        actionButtons.appendChild(clearButton);

        const okButton = document.createElement("button");
        okButton.innerText = "OK";
        actionButtons.appendChild(okButton);

        typeof options.parent === "string"
            ? document.querySelector(options.parent).appendChild(element)
            : options.parent.appendChild(element)
    }
}
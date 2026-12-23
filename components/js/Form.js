import { applyStyles } from "../internal/applyStyles.js"

export function useStyles() {
    applyStyles(`
        form {
            display: flex;
            flex-direction: column;
            border-radius: 25px;
        }

        form > * {
            height: 50px;
            background: var(--bg);
            border: none;
            padding: 20px;
        }
    `);
}

export function create(options = {}) {
    const parent = options.parent;
    const id = options.id;
    const inputs = options.inputs;

    const formDiv = document.createElement("form");
    formDiv.dataset.id = id;

    inputs.forEach(input => {
        switch (input.type) {
            case "text":
                const text = document.createElement("input");
                text.placeholder = input.placeholder;
                text.type = input.hidecontent === true ? "password" : "text";
                text.dataset.id = input.id;

                formDiv.appendChild(text);

                break;
        }
    });

    typeof parent === "string"
        ? document.querySelector(parent).appendChild(formDiv)
        : parent.appendChild(formDiv)
}

export function getInputValue(options = {}) {
    const form = options.form;
    const input = options.form;

    const selector = document.querySelector(`form[data-id=${form}] [data-id=${input}]`);

    return selector.value;
}
import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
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

useStyles();

export class Form {
    constructor(options = {}) {
        const parent = options.parent;
        const inputs = options.inputs;

        const formDiv = document.createElement("form");

        inputs.forEach(input => {
            switch (input.type) {
                case "text":
                    const text = document.createElement("input");
                    text.placeholder = input.placeholder;
                    text.type = input.hidecontent === true ? "password" : "text";

                    formDiv.appendChild(text);

                    break;
            }
        });

        typeof parent === "string"
            ? document.querySelector(parent).appendChild(formDiv)
            : parent.appendChild(formDiv)
    }
}
import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        h1 {
    font-size: 30px;
    font-weight: bold;
    color: var(--color);
    line-height: 1.15;
    padding: 16px;
    margin-bottom: 60px;
    border-radius: 16px;
    text-align: left;
}

h2 {
    font-size: 24px;
    font-weight: bold;
    color: var(--color);
    margin-bottom: 30px;
}

:root,
[data-theme="dark"] {
    --color: #efefef;
}

:root,
[data-theme="light"] {
    --color: #0d1117;
}
    `)
}

useStyles();

export class Heading {
    constructor(options = {}) {
        this.parent = options.parent;
        this.level = options.level;
        this.content = options.content;

        this.heading = document.createElement(`h${this.level}`);
        this.heading.textContent = this.content || "";

        typeof this.parent === "string"
            ? document.querySelector(this.parent).appendChild(this.heading)
            : this.parent.appendChild(this.heading)
    }
}
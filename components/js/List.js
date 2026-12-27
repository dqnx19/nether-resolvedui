import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        li {
    font-size: 16px;
    line-height: 1.6;
    margin-left: 30px;
}`)
}

useStyles();

export class List {
    constructor(options = {}) {
        this.parent = options.parent;
        this.ordered = options.ordered;
        this.items = options.items;

        this.list = document.createElement(this.ordered ? "ol" : "ul")

        this.items.forEach(item => {
            const listItem = document.createElement("li");
            listItem.textContent = item;
            this.list.appendChild(listItem);
        });

        typeof this.parent === "string"
            ? document.querySelector(this.parent).appendChild(this.list)
            : this.parent.appendChild(this.list)
    }
}
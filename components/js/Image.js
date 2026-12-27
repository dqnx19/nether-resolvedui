import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        img {
    border-radius: 20px;
}
    `)
}

useStyles();

export class Image {
    constructor(options = {}) {
        this.image = document.createElement("img");

        this.parent = options.parent;
        this.source = options.source;
        this.alt = options.alt;
        this.width = options.width;
        this.height = options.height;
        this.title = options.title;

        this.image.src = this.source;
        this.image.alt = this.alt;
        this.image.width = this.width;
        this.image.height = this.height;
        this.image.title = this.title;

        typeof this.parent === "string"
            ? document.querySelector(this.parent).appendChild(this.image)
            : this.parent.appendChild(this.image);
    }
}
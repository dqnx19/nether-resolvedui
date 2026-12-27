import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        header {
    top: 0;
    left: 0;
    right: 0;
    height: 100px;
    width: 100%;
    border-bottom-left-radius: 10px;
    border-bottom-right-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.logo {
    width: 75px;
    height: 75px;
    border: none;
    background-color: unset;
    cursor: pointer;
    transition: none;
    border-radius: 0%;
}

.logo:hover {
    background-color: none;
}

.logo img {
    width: 75px;
    height: 75px;
}
    `)
}

useStyles();

export class Header {
    constructor(options = {}) {
        this.logo = options.logo;

        this.header = document.createElement("header");
        if (this.logo) {
            this.container = document.createElement("div");
            this.container.className = "logo";
            this.header.appendChild(this.container);

            this.image = document.createElement("img");
            this.image.src = this.logo;
            this.container.appendChild(this.image);
        }

        document.body.appendChild(this.header);
    }
}
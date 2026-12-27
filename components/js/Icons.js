import { applyStyles } from "../internal/applyStyles";

function useStyles() {
    applyStyles(`
        .icons img {
            width: 50px;
            height: 50px;
        }
    `)
}

useStyles();

export class Icons {
    constructor(options = {}) {
        this.parent = options.parent;
        this.icons = options.icons;

        const iconsDiv = document.createElement("div");
        iconsDiv.className = "icons";

        this.icons.forEach(icon => {
            const iconImg = document.createElement("img");

            iconImg.src = icon.source;
            iconsDiv.appendChild(iconImg);
        });

        typeof this.parent === "string"
            ? document.querySelector(this.parent).appendChild(iconsDiv)
            : this.parent.appendChild(iconsDiv)
    }
}
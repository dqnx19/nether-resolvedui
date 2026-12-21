import { applyStyles } from "../internal/applyStyles";

export function useStyles() {
    applyStyles(`
        .icons img {
            width: 50px;
            height: 50px;
        }
    `)
}

export function create(options = {}) {
    const parent = options.parent;
    const id = options.id;
    const icons = options.icons;

    const iconsDiv = document.createElement("div");

    iconsDiv.dataset.id = id;

    icons.forEach(icon => {
        const iconImg = document.createElement("img");

        iconImg.src = icon.source;
        iconsDiv.appendChild(iconImg);
    });

    typeof parent === "string"
        ? document.querySelector(parent).appendChild(iconsDiv)
        : parent.appendChild(iconsDiv)

    return iconsDiv
}
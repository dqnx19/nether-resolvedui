import { applyStyles } from "../internal/applyStyles.js"

export function useStyles() {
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

export function create(options = {}) {
    const logo = options.logo;

    const header = document.createElement("header");
    if (logo) {
        const container = document.createElement("div");
        container.className = "logo";
        header.appendChild(container);

        const image = document.createElement("img");
        image.src = logo;
        container.appendChild(image);
    }

    document.body.appendChild(header);

    return header;
}
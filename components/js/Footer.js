import { applyStyles } from "../internal/applyStyles.js"

export function useStyles() {
    applyStyles(`
        footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    transition: height 0.1s ease;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    display: flex;
    justify-content: center;
    flex-direction: row;
    gap: 5px;
    padding: 10px;
    overflow-x: auto;
    align-items: flex-end;
}

footer .screen {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
    padding: 5px;
    width: fit-content;
    border-radius: 12px;
    cursor: pointer;
    border: none;
    background: transparent;
    transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}

footer .screen img {
    width: 40px;
    height: 40px;
    pointer-events: none;
    border-radius: 0px;
}

footer .screen:hover, {
    transform: scale(1.06);
    background: rgba(255, 255, 255, 0.15);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
}
    `);
}

export function create(options = {}) {
    const footer = document.createElement("footer");

    footer.dataset.id = options.id ?? "";
    (options.screens ?? []).forEach(screen => {
        const screenButton = document.createElement("button");
        screenButton.className = "screen-button";
        
        const image = document.createElement("img");
        image.src = screen.image;
        screenButton.appendChild(image);

        typeof screen.onclick === "function"
            ? screenButton.addEventListener("click", () => { screen.onclick() })
            : screenButton.addEventListener("click", () => { eval(screen.onclick )})

        footer.appendChild(screenButton)
    });

    typeof options.parent === "string"
        ? document.querySelector(options.parent).appendChild(footer)
        : options.parent.appendChild(footer)

    return footer;
}
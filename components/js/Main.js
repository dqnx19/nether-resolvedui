import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        main {
        position: fixed;
    left: 300px;
    right: 300px;
    top: 100px;
    bottom: 100px;

        border-radius: 20px;
    padding: 16px;

    overflow-y: auto;
    overflow-x: hidden;

    box-sizing: border-box;
    background: var(--main-bg);

    display: flex;
    flex-direction: column;
    gap: 10px;
}

main > * {
    overflow-y: auto;

    box-sizing: border-box;
    flex-shrink: 0;
}

/* Chrome, Edge, Safari */
main::-webkit-scrollbar {
    width: 10px;
}

main::-webkit-scrollbar-track {
    background: transparent;
}

main::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 20px;
    border: 3px solid transparent;
    background-clip: content-box;
}

main::-webkit-scrollbar-thumb:hover {
    background: #aaa;
    background-clip: content-box;
}

main {
    scrollbar-width: thin;
    scrollbar-color: #888 transparent;
}

@media(max-width: 600px) {
    main {
        width: calc(100% - 20px);
        left: 10px;
        right: 10px;
    }
}
    `)
}

useStyles();

export class Main {
    constructor() {
        this.main = document.body.querySelector("main");

        if (!this.main) {
            this.main = document.createElement("main");
            document.body.appendChild(this.main);
        }
    }
}
import { applyStyles } from "../internal/applyStyles.js"

export function useStyles() {
    applyStyles(`
        main {
        position: fixed;
    left: 300px;
    right: 300px;
    top: 100px;
    bottom: 100px;

    width: calc(100% - 40px);
    max-width: 1200px;

    height: calc(100vh - 200px);
    border-radius: 20px;
    padding: 16px;

    overflow-y: auto;
    overflow-x: hidden;

    box-sizing: border-box;
    background: var(--main-bg);
}

main > * {
    overflow-y: auto;

    box-sizing: border-box;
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
        margin-left: 10px;
        margin-right: 10px;
    }
}
    `)
}

export function create() {
    const main = document.createElement("main");
    document.body.appendChild(main);

    return main;
}
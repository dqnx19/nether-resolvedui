import { applyStyles } from "../internal/applyStyles.js"

export function useStyles() {
    applyStyles(`
        * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: var(--color);
    font-family: 'Lexend', sans-serif;
    font-weight: bold;
    -webkit-font-smoothing: antialiased;
}

body {
    min-width: 100vw;
    min-height: 100vh;
    overflow: hidden;
    text-rendering: optimizeLegibility;
    background-color: var(--body-bg);
}

:root,
[data-theme="light"] {
    --body-bg: #f8fafd;
    --main-bg: #ffffff;
    --bg: #ebf3ff;
    --bg-hover: #ededed;
    --color: black;
}

[data-theme="dark"] {
    --body-bg: #1b1b1b;
    --main-bg: #131314;
    --bg: #1e1f20;
    --bg-hover: #2d2e2e;
    --color: white;
}
`)
}

export function create(options = {}) {
    const theme = options.theme ?? "light";
    const language = options.language;

    if (!document.body) {
        const body = document.createElement("body");
        document.documentElement.appendChild(body);
    }

    const body = document.body;

    body.dataset.theme = theme;
    body.dataset.language = language;

    return body;
}

export function getAppRoot() {
    return document.body;
}

export function setTheme(options = {}) {
    const theme = options.theme ?? "light";

    const body = document.body;
    if (body) body.dataset.theme = theme;
}

export function setLanguage(options = {}) {
    const language = options.language;

    const body = document.body;
    if (body) body.dataset.language = language;
}
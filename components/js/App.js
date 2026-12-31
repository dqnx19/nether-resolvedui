import { applyStyles } from "../internal/applyStyles.js"
import { marked } from "../lib/marked.js"

function useStyles() {
    applyStyles(`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@600&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');

        [data-font="fredoka"] {
    --font: 'Fredoka', sans-serif;
}

[data-font="jetbrains-mono"] {
    --font: 'JetBrains Mono', monospace;
}

        * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: var(--color);
    font-family: var(--font);
    font-weight: 600;
    font-style: normal;
    font-width: normal;
    opacity: 1;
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

useStyles();

export class App {
    constructor(options = {}) {
        const theme = options.theme ?? "light";
        const language = options.language ?? "en";
        const font = options.font ?? "jetbrains-mono";
        const title = options.title ?? "";

        if (!document.body) {
            const body = document.createElement("body");
            document.documentElement.appendChild(body);
        }

        const body = document.body;

        body.dataset.theme = theme;
        body.dataset.language = language;
        body.dataset.font = font;
        document.title = title;
    }

    getAppRoot() {
        return document.body;
    }

    setTheme(options = {}) {
        const theme = options.theme ?? "light";

        const body = document.body;
        if (body) body.dataset.theme = theme;
    }

    setLanguage(options = {}) {
        const language = options.language;

        const body = document.body;
        if (body) body.dataset.language = language;
    }

    setFont(options = {}) {
        const font = options.font ?? "jetbrains-mono";

        if (document.body) {
            document.body.dataset.font = font;
        }
    }

    setTitle(options = {}) {
        const title = options.title;

        document.title = title;
    }

    scroll(options = {}) {
        const position = options.position;

        let positionFromTop;

        if (position === "top") {
            positionFromTop = 0;
        } else if (position === "bottom") {
            positionFromTop = document.documentElement.scrollHeight;
        }

        window.scrollTo({
            behavior: "smooth",
            top: positionFromTop
        });
    }

    parseMarkdown(options = {}) {
        const input = options.input;

        const output = marked.parse(input);
        return output;
    }
}
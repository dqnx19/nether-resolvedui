import { applyStyles } from "../internal/applyStyles.js"
import { marked } from "../lib/marked.js";

export function useStyles() {
    applyStyles(`
        .copy-box {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 10px;
    background-color: var(--bg);
    flex: 1;
}

.copy-box:hover {
    background-color: var(--bg-hover);
}

.copy-box .language {
    display: flex;
    align-items: center;
    padding: 16px 40px;
    font-weight: 600;
    color: #f0f0f0;
    font-size: 1rem;
}

.copy-box .lines {
    padding: 20px;
    font-size: 1rem;
    color: var(--color);
    line-height: 1.5;
    white-space: pre-wrap;
    font-weight: 100;
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
}

.copy-box .lines .line-number {
    border-right: 1px solid #776655;
    padding-right: 10px;
}

.copy-box .lines .line-code {
    padding-left: 10px;
}
`)
}

export function setupMarkdown() {
    marked.use({
        renderer: {
            code({ text, lang }) {
                return create({ language: lang, code: text }).outerHTML
            }
        }
    });
}

export function create(options = {}) {
    const id = options.id;
    const language = options.language;
    const code = options.code;
    const parent = options.parent;

    const lines = code.split("\n");

    const copyBoxDiv = document.createElement("div");
    copyBoxDiv.className = "copy-box";
    copyBoxDiv.dataset.id = id;

    const CopyBoxLanguage = document.createElement("div");
    CopyBoxLanguage.className = "language";
    CopyBoxLanguage.innerText = language;
    copyBoxDiv.appendChild(CopyBoxLanguage);

    const CopyBoxLines = document.createElement("div");
    CopyBoxLines.className = "lines";
    CopyBoxLines.innerHTML = lines.map((line, index) => {
        return `
            <div class="line-number">${index + 1}</div>
            <div class="line-code">${line}</div>
        `
    }).join("");
    copyBoxDiv.appendChild(CopyBoxLines);

    if (parent) {
        typeof parent === "string"
            ? document.querySelector(parent).appendChild(copyBoxDiv)
            : parent.appendChild(copyBoxDiv)
    }

    return copyBoxDiv;
}

export function changeLanguage(options = {}) {
    const id = options.id;
    const language = options.language;

    document.querySelector(`.copy-box[data-id="${id}"] .head .language`).textContent = language;
}

export function changeCode(options = {}) {
    const id = options.id;
    const code = options.code;

    const lines = code.split("\n");

    const box = document.querySelector(`.copy-box[data-id="${id}"] .body .code`);

    box.innerHTML = lines.map((line, index) => {
        return `
            <div>${index + 1} ${line}</div>
        `
    }).join("");;
}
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
}

.copy-box:hover {
    background-color: var(--bg-hover);
}

.copy-box .head {
    display: flex;
    align-items: center;
    padding: 16px 20px;
    font-weight: 600;
    color: #f0f0f0;
}

.copy-box .head .language {
    font-size: 1rem;
}

.copy-box .body {
    padding: 20px;
    font-size: 1rem;
}

.copy-box .body .code {
    font-size: 1rem;
    color: var(--color);
    line-height: 1.5;
    white-space: pre-wrap;
    font-weight: 100;
}
`)
}

export function setupMarkdown() {
    marked.use({
        renderer: {
            code({ text, lang }) {
                return `
                    <div class="copy-box">
                        <div class="head">
                            <span class="language">${lang ?? ""}</span>
                        </div>
                        <div class="body">
                            <div class="code">${text}</div>
                        </div>
                    </div>
                `;
            }
        }
    });
}

export function create(options = {}) {
    const id = options.id;
    const language = options.language;
    const code = options.code;
    const parent = options.parent;

    const element = document.createElement("div");
    element.className = "copy-box";
    id
        ? element.dataset.id = id
        : null
    element.innerHTML = `
        <div class="head">
            <span class="language">${language ?? ""}</span>
        </div>
        <div class="body">
            <div class="code">${code ?? ""}</div>
        </div>
    `;

    parent
        ? typeof options.parent === "string"
            ? document.querySelector(options.parent).appendChild(element)
            : options.parent.appendChild(element)
        : null


    return element;
}

export function changeLanguage(options = {}) {
    const id = options.id;
    const language = options.language;

    document.querySelector(`.copy-box[data-id="${id}"] .head .language`).textContent = language;
}

export function changeCode(options = {}) {
    const id = options.id;
    const code = options.code;

    document.querySelector(`.copy-box[data-id="${id}"] .body .code`).textContent = code;
}
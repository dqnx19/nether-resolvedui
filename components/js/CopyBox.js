import { applyStyles } from "../internal/applyStyles.js"
import { marked } from "../lib/marked.js";

export function useStyles() {
    applyStyles(`
        .copy-box {
            display: flex;
            flex-direction: column;
            overflow: hidden;
            border-radius: 10px;
        }

        .copy-box * {
            padding: 20px;
            background-color: var(--bg);
            border: none
        }

        .copy-box:hover {
            background-color: var(--bg-hover);
        }

        .copy-box .language {
            display: flex;
            font-weight: 600;
            color: #f0f0f0;
            font-size: 1rem;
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

    const copyBoxDiv = document.createElement("div");
    copyBoxDiv.className = "copy-box";
    copyBoxDiv.dataset.id = id;

    const CopyBoxLanguage = document.createElement("div");
    CopyBoxLanguage.className = "language";
    CopyBoxLanguage.innerText = language;
    copyBoxDiv.appendChild(CopyBoxLanguage);

    const CopyBoxCopyButton = document.createElement("button");
    CopyBoxCopyButton.className = "copy-button";
    CopyBoxCopyButton.innerText = "Copy";
    document.addEventListener("click", async (event) => {
        const button = event.target.closest(".copy-button");

        if (!button) return;

        const copyBox = button.closest(".copy-box");
        const code = copyBox.querySelector(".code").innerText;

        try {
            await navigator.clipboard.writeText(code);

            button.innerText = "Copied!";

            setTimeout(() => {
                button.innerText = "Copy";
            }, 1500);
        } catch (error) {
            console.error("Clipboard error:", error);
        }
    });
    copyBoxDiv.appendChild(CopyBoxCopyButton)

    const CopyBoxCode = document.createElement("div");
    CopyBoxCode.className = "code";
    CopyBoxCode.innerText = code
    copyBoxDiv.appendChild(CopyBoxCode);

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

    const box = document.querySelector(`.copy-box[data-id="${id}"] .language`);

    box.textContent = language;
}

export function changeCode(options = {}) {
    const id = options.id;
    const code = options.code;

    const box = document.querySelector(`.copy-box[data-id="${id}"] .code`);

    box.innerHTML = code
}
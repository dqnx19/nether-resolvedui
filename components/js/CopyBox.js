import { applyStyles } from "../internal/applyStyles.js"
import { marked } from "../lib/marked.js";

function useStyles() {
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

useStyles();

export function setupMarkdown() {
    marked.use({
        renderer: {
            code({ text, lang }) {
                const copyBox = new CopyBox({ language: lang, code: text })
                return copyBox.copyBoxDiv.outerHTML
            }
        }
    });
}

setupMarkdown();

export class CopyBox {
    constructor(options = {}) {
        this.language = options.language;
        this.code = options.code;
        this.parent = options.parent;

        this.copyBoxDiv = document.createElement("div");
        this.copyBoxDiv.className = "copy-box";

        const CopyBoxLanguage = document.createElement("div");
        CopyBoxLanguage.className = "language";
        CopyBoxLanguage.innerText = this.language;
        this.copyBoxDiv.appendChild(CopyBoxLanguage);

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
        this.copyBoxDiv.appendChild(CopyBoxCopyButton)

        const CopyBoxCode = document.createElement("div");
        CopyBoxCode.className = "code";
        CopyBoxCode.innerText = this.code
        this.copyBoxDiv.appendChild(CopyBoxCode);

        if (this.parent) {
            typeof this.parent === "string"
                ? document.querySelector(this.parent).appendChild(this.copyBoxDiv)
                : this.parent.appendChild(this.copyBoxDiv);
        }
    }
}
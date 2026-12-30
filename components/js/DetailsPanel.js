import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        .details-panel {
    background-color: var(--background-color);
    color: var(--color);
    border-radius: 12px;
    padding: 16px 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.details-panel .detail {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 18px;
    font-weight: 400;
    line-height: 1.4;
}

.details-panel .detail img {
    width: 28px;
    height: 28px;
    object-fit: contain;
    flex-shrink: 0;
}

.details-panel .detail span {
    font-weight: 600;
}

:root,
[data-theme="dark"] {
    --background-color: #12315a;
    --color: #f1f5ff;
}

[data-theme="light"] {
    --background-color: #f8fafc;
    --color: #1e293b;
}`)
}

useStyles();

export class DetailsPanel {
    constructor(options = {}) {
        const parent = options.parent;
        const details = options.details;

        const detailsPanel = document.createElement("div");
        detailsPanel.className = "details-panel";

        if (details) {
            details.forEach(detailSrc => {
                const detail = document.createElement("div");
                detail.className = "detail";
                detailsPanel.appendChild(detail);

                const image = document.createElement("img");
                image.src = detailSrc.image;
                detail.appendChild(image);

                const text = document.createElement("span");
                text.textContent = detailSrc.text;
                detail.appendChild(text);
            });
        };

        if (parent) {
            typeof parent === "string"
                ? document.querySelector(parent).appendChild(detailsPanel)
                : parent.appendChild(detailsPanel)
        }
    }
}
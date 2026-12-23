import { applyStyles } from "../internal/applyStyles.js"

export function useStyles() {
    applyStyles(`
        form {
            display: flex;
            flex-direction: column;
            border-radius: 25px;
        }

        form > * {
            height: 50px;
            background: var(--bg);
            border: none;
            padding: 20px;
        }
    `);
}
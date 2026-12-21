import { applyStyles } from "../internal/applyStyles";

export function useStyles() {
    applyStyles(`
        .icons img {
            width: 50px;
            height: 50px;
        }
    `)
}
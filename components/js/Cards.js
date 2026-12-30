import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        .cards {
    all: unset;
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    padding: 16px;
    flex-direction: row;
}

.card {
    all: unset;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 16px;
    padding: 20px;
    background: var(--bg);
    border-radius: 20px;
    transition: transform .25s ease, box-shadow .25s ease, background .25s ease, border-color .25s ease;
    font-size: unset;
}

.card img {
    width: 64px;
    height: 64px;
}

.card span {
    font-size: 32px;
}

.card:hover {
    background-color: #2d2e2e;
}
    `)
}

useStyles();

export class Cards {
    constructor(options) {
        if (typeof options === "string") {
            options = JSON.parse(options)
        }

        const parent = options.parent;
        const cards = options.cards;

        const cardsContainer = document.createElement("div");
        cardsContainer.className = "cards";

        cards.forEach(card => {
            const cardDiv = document.createElement("div");
            cardDiv.className = "card";

            const img = document.createElement("img");
            img.src = card.image
            cardDiv.appendChild(img);

            const span = document.createElement("span");
            span.textContent = card.heading
            cardDiv.appendChild(span);

            if (typeof card.onclick === "function") {
                cardDiv.addEventListener("click", card.onclick);
            }
            cardsContainer.appendChild(cardDiv);
        });

        typeof parent === "string"
            ? document.querySelector(parent).appendChild(cardsContainer)
            : parent.appendChild(cardsContainer)
    }
}
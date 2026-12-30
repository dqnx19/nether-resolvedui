import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        .grouped-list {
    all: unset;
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 8px 0;
}

.grouped-list .item {
    all: unset;
    display: flex;
    align-items: center;
    gap: 18px;
    width: 100%;
    padding: 18px 20px;
    background: hsl(220 15% 12%);
    border-radius: 10px;
    color: hsl(0 0% 98%);
    cursor: pointer;
    box-shadow: 0 1px 2px hsl(0 0% 0% / 0.25);
    transition: background .25s ease, box-shadow .25s ease, transform .2s ease;
}

.grouped-list .item:hover {
    background: hsl(220 15% 16%);
    box-shadow: 0 4px 10px hsl(0 0% 0% / 0.25);
}

.grouped-list .item:active {
    transform: scale(0.97);
}

.grouped-list .item img {
    width: 32px;
    height: 32px;
    padding: 6px;
    background: hsl(220 15% 20%);
    border-radius: 50%;
    opacity: 0.9;
    transition: opacity .25s ease, transform .25s ease;
}

.grouped-list .item:hover img {
    opacity: 1;
    transform: scale(1.05);
}

.grouped-list:first-child,
.grouped-list:last-child {
    border-radius: 20px;
}
    `)
}

useStyles();

export class GroupedList {
    constructor(options = {}) {
        const parent = options.parent;
        const items = options.items;

        const groupedListDiv = document.createElement("div");
        groupedListDiv.className = "grouped-list";

        items.forEach(item => {
            const groupedListItem = document.createElement("div");
            groupedListItem.className = "item";

            const groupedListItemImage = document.createElement("img");
            groupedListItemImage.src = item.img;
            groupedListItem.appendChild(groupedListItemImage);

            const groupedListItemText = document.createElement("p");
            groupedListItemText.textContent = item.text;
            groupedListItem.appendChild(groupedListItemText);

            groupedListDiv.appendChild(groupedListItem);
        });

        typeof parent === "string"
            ? document.querySelector(parent).appendChild(groupedListDiv)
            : parent.appendChild(groupedListDiv)
    };
}
import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    border-radius: 12px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(8px);
}

/* Header */
th {
    font-weight: 600;
    font-size: 15px;
    text-align: left;
    padding: 14px 18px;
    background: rgba(255, 255, 255, 0.12);
    color: #fff;
    border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

/* Cells */
td {
    font-weight: 400;
    font-size: 15px;
    padding: 14px 18px;
    color: #eaeaea;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    transition: background 0.15s ease;
}

/* Hover row */
tr:hover td {
    background: rgba(255, 255, 255, 0.08);
}

/* Last row border fix */
tr:last-child td {
    border-bottom: none;
}

/* Optional: subtle shadow */
table {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}`)
}

useStyles();

export class Table {
    constructor(options = {}) {
        const parent = options.parent;
        const head = options.head;
        const body = options.body;

        const table = document.createElement("table");

        const tableHead = document.createElement("thead");
        table.appendChild(tableHead);
        
        head.forEach(row => {
            const tableRow = document.createElement("tr");
            
            row.forEach(cell => {
                const tableCell = document.createElement("th");
                
                tableCell.colSpan = cell.colspan ?? "1";
                tableCell.rowSpan = cell.rowSpan ?? "1";
                tableCell.textContent = cell.text;
                
                tableRow.appendChild(tableCell);
            })
            tableHead.appendChild(tableRow)
        });
        
        const tableBody = document.createElement("tbody");
        table.appendChild(tableBody);
        
        body.forEach(row => {
            const tableRow = document.createElement("tr");
            
            row.forEach(cell => {
                const tableCell = document.createElement("td");
                
                tableCell.colSpan = cell.colspan ?? "1";
                tableCell.rowSpan = cell.rowSpan ?? "1";
                tableCell.textContent = cell.text;
                
                tableRow.appendChild(tableCell);
            })
            tableBody.appendChild(tableRow)
        });

        typeof parent === "string"
            ? document.querySelector(parent).appendChild(table)
            : parent.appendChild(table)
    }
}
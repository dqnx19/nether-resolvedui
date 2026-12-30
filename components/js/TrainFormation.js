import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        .train-formation {
    display: flex;
    flex-wrap: wrap;
    overflow-x: visible;
    width: 100%;
}

.train-formation > * {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    border-radius: 10px;
    width: 200px;
    height: 50px;
    background-color: rgb(35, 155, 253);
    margin: 5px;
}

.locomotive {
    border-top-left-radius: 50px;
    border-top-right-radius: 50px;
}

.unit-left {
    border-top-left-radius: 50px;
}

.unit-right {
    border-top-right-radius: 50px;
}
    `)
}

useStyles();

export class TrainFormation {
    constructor(options = {}) {
        const parent = options.parent;
        const objects = options.objects;

        const TrainFormationDiv = document.createElement("div");

        objects.forEach(object => {
            const TrainFormationObject = document.createElement("div");

            if (["locomotive", "unit-left", "unit-right"].includes(object.type)) {
                TrainFormationObject.className = object.type
            }

            TrainFormationDiv.appendChild(TrainFormationObject);
        });

        typeof parent === "string"
            ? document.querySelector(parent).appendChild(TrainFormationDiv)
            : parent.appendChild(TrainFormationDiv)

    }
}
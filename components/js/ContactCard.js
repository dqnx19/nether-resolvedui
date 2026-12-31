import { applyStyles } from "../internal/applyStyles.js"

function useStyles() {
    applyStyles(`
        .contact-card {
            display: flex;
            flex-direction: column;
            padding: 20px;
            gap: 20px;
            background-color: var(--bg);
            border-radius: 10px;
        }
            
        .contact-card:hover {
            background-color: var(--bg-hover);
        }

        .contact-card * {
            font-size: 20px;
        }

        .contact-card .item {
            display: flex;
            flex-direction: row;
            gap: 20px;
        }

        .contact-card .item img {
            width: 32px;
            height: 32px;
        }
            
        .contact-card .item a {
            text-decoration: none;
        }
    `)
}

useStyles();

export class ContactCard {
    constructor(options = {}) {
        const parent = options.parent;
        const name = options.name
        const website = options.website;
        const email = options.email;
        const phone = options.phone;

        const moduleURL = import.meta.url;

        const container = document.createElement("div");
        container.className = "contact-card";

        if (name) {
            const nameContainer = document.createElement("div");
            nameContainer.className = "item";
            nameContainer.dataset.id = "name";
            container.appendChild(nameContainer);

            const nameImage = document.createElement("img");
            nameImage.src = new URL("../img/contact-card.name.svg", moduleURL);
            nameContainer.appendChild(nameImage);

            const nameText = document.createElement("p");
            nameText.innerText = name;
            nameContainer.appendChild(nameText);
        }

        if (website) {
            const websiteContainer = document.createElement("div");
            websiteContainer.className = "item";
            websiteContainer.dataset.id = "website";
            container.appendChild(websiteContainer);

            const websiteImage = document.createElement("img");
            websiteImage.src = new URL("../img/contact-card.website.svg", moduleURL);
            websiteContainer.appendChild(websiteImage);

            const websiteText = document.createElement("a");
            websiteText.innerText = website;
            websiteText.href = website.startsWith("https://") || website.startsWith("http://") ? website : "https://" + website;
            websiteContainer.appendChild(websiteText);
        }

        if (email) {
            const emailContainer = document.createElement("div");
            emailContainer.className = "item";
            emailContainer.dataset.id = "email";
            container.appendChild(emailContainer);

            const emailImage = document.createElement("img");
            emailImage.src = new URL("../img/contact-card.email.svg", moduleURL);
            emailContainer.appendChild(emailImage);

            const emailText = document.createElement("a");
            emailText.innerText = email;
            emailText.href = "mailto:" + email;
            emailContainer.appendChild(emailText);
        }

        if (phone) {
            const phoneContainer = document.createElement("div");
            phoneContainer.className = "item";
            phoneContainer.dataset.id = "phone";
            container.appendChild(phoneContainer);

            const phoneImage = document.createElement("img");
            phoneImage.src = new URL("../img/contact-card.phone.svg", moduleURL);
            phoneContainer.appendChild(phoneImage);

            const phoneText = document.createElement("a");
            phoneText.innerText = phone;
            phoneText.href = "tel:" + phone;
            phoneContainer.appendChild(phoneText);
        }

        typeof parent === "string"
            ? document.querySelector(parent).appendChild(container)
            : parent.appendChild(container)
    }
}
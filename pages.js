import * as vorxel from "https://vorxel.nether.click/vorxel/vorxel.js"

import { App } from "./components/js/App.js";
import { Cards } from "./components/js/Cards.js";
import { Tabs } from "./components/js/Tabs.js";
import { Header } from "./components/js/Header.js";
import { Main } from "./components/js/Main.js";
import { Footer } from "./components/js/Footer.js";
import { ContactCard } from "./components/js/ContactCard.js";
import { CopyBox } from "./components/js/CopyBox.js";

vorxel.setFavicon({ url: "img/icons/favicon.svg" });

const maindb = await fetch("json/pages.json").then(r => r.json());

const app = new App({
    language: "en",
    theme: "dark",
    font: "jetbrains-mono"
})

const header = new Header({
    logo: "img/icons/favicon.svg"
})

const main = new Main();

import { setAppDrawerContent } from "https://nether.click/js/import-app-drawer.js"
setAppDrawerContent();

const footer = new Footer({
    screens: [
        {
            image: "img/icons/favicon.svg",
            onclick: () => {
                showHome();
            }
        },
        {
            image: "img/links-icons/components.svg",
            onclick: () => {
                showComponents();
            }
        },
        {
            image: "img/links-icons/about.svg",
            onclick: () => {
                showAbout();
            }
        }
    ]
})

function showHome() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Nether Web UI" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    const cards = new Cards({
        parent: "main",
        cards: [
            {
                heading: "Components",
                image: "img/links-icons/components.svg",
                onclick: () => { showComponents() }
            },
            {
                heading: "About",
                image: "img/links-icons/about.svg",
                onclick: () => { showAbout() }
            }
        ]
    });
}

async function showComponents() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Components - Nether Web UI" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    const components = await fetch("json/components.json").then(r => r.json());

    new Tabs({
        parent: "main",
        tabs: await Promise.all(components.map(async component => {
            const readme = await fetch(`components/md/${component}.md`).then(r => r.text());
            
            return {
                title: component,
                innerHTML: `
                    ${new CopyBox({ language: "JavaScript", code: `import {${component}} from "${window.location.origin}/components/js/${component}.js"` }).outerHTML}
                    ${app.parseMarkdown({ input: readme })}
                `
            }
        }))
    })
}

function showAbout() {
    vorxel.scrollUp();
    vorxel.setTitle("About - Nether Web UI");
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    new ContactCard({
        parent: "main",
        website: "web-ui.nether.click"
    })
}

showHome();

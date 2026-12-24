import * as vorxel from "https://vorxel.nether.click/vorxel/vorxel.js"
import * as App from "./components/js/App.js"
import * as Headings from "./components/js/Heading.js"
import * as Cards from "./components/js/Cards.js"
import * as Tabs from "./components/js/Tabs.js"
import * as Header from "./components/js/Header.js"
import * as Main from "./components/js/Main.js"
import * as Footer from "./components/js/Footer.js"
import * as ContactCard from "./components/js/ContactCard.js"
import * as CopyBox from "./components/js/CopyBox.js"

App.useStyles();
Headings.useStyles();
Cards.useStyles();
Tabs.useStyles();
Header.useStyles();
Main.useStyles();
Footer.useStyles();
ContactCard.useStyles();
CopyBox.useStyles();

CopyBox.setupMarkdown();

vorxel.setFavicon({ url: "img/icons/favicon.svg" });

const maindb = await fetch("json/pages.json").then(r => r.json());

App.create({
    language: "en",
    theme: "dark",
    font: "jetbrains-mono"
})

Header.create({
    logo: "img/icons/favicon.svg"
})

Main.create()

import { setAppDrawerContent } from "https://nether.click/js/import-app-drawer.js"
setAppDrawerContent();

Footer.create({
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

window.showHome = showHome
window.showComponents = showComponents
window.showAbout = showAbout

function showHome() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Nether Web UI" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    Headings.create({
        level: 1,
        content: "Welcome to Nether Web UI",
        parent: "main",
    });

    Cards.create({
        parent: "main",
        id: "links",
        cards: []
    });

    maindb.forEach(page => {
        Cards.addCard({
            onclick: page.func,
            image: `img/links-icons/${page.techname}.svg`,
            heading: page.name,
            parent: "links"
        })
    });
}

async function showComponents() {
    vorxel.scrollUp();
    vorxel.setTitle({ title: "Components - Nether Web UI" });
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    Headings.create({
        level: 1,
        content: "Components",
        parent: "main"
    })

    Tabs.create({
        parent: "main",
        id: "components",
        tabs: []
    })

    const components = await fetch("json/components.json").then(r => r.json());

    for (const component of components) {
        const readme = await fetch(`components/md/${component}.md`)
            .then(r => r.text());

        Tabs.addTab({
            title: component,
            id: component,
            parent: "components",
            innerHTML: `
                ${CopyBox.create({ language: "JavaScript", code: `import * as ${component} from "${window.location.origin}/components/js/${component}.js"` }).outerHTML}
                ${App.parseMarkdown({ input: readme })}
                `
        });
    }
}

function showAbout() {
    vorxel.scrollUp();
    vorxel.setTitle("About - Nether Web UI");
    vorxel.setHTML({
        selector: "main",
        content: ""
    })

    Headings.create({
        level: 1,
        parent: "main",
        content: "About"
    })

    ContactCard.create({
        parent: "main",
        website: "web-ui.nether.click"
    })
}

showHome();

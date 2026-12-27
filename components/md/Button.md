```javascript
const button = new Button({
    id: "",
    text: "",
    onclick: () => {},
    parent: ""
})
```

- `text`: Text displayed inside the button.
- `onclick`: JavaScript callback function executed when the button is clicked.
- `parent`: Parent element to which the button will be appended. Accepts either a CSS selector string or a DOM element.
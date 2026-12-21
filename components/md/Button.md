## API - useStyles
```javascript
Button.useStyles()
```

## API - create

```javascript
Button.create({
    id: "",
    text: "",
    onclick: () => {},
    parent: ""
})
```

- `id`: Unique identifier used to reference and manipulate the button.
- `text`: Text displayed inside the button.
- `onclick`: JavaScript callback function executed when the button is clicked.
- `parent`: Parent element to which the button will be appended. Accepts either a CSS selector string or a DOM element.
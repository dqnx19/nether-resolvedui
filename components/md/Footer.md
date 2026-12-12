## API – useStyles

```javascript
Footer.useStyles();
```

## API – create

```javascript
Footer.create({
    parent: "",
    id: "",
    screens: [
        {
            image: "",
            onclick: ""
        }
    ]
});
```

- `parent`: DOM element or query selector string where the component will be appended.
- `id`: Component identifier (`data-id`).
- `screens`: Array of screen configurations.
  - `image`: Image source for the screen button.
  - `onclick`: Click event handler. Accepts a function or JavaScript string.
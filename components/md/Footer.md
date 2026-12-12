## API – useStyles

```javascript
Footer.useStyles();
```

## API – create

```javascript
Footer.create({
    screens: [
        {
            image: "",
            onclick: ""
        }
    ]
});
```

- `screens`: Array of screen configurations.
  - `image`: Image source for the screen button.
  - `onclick`: Click event handler. Accepts a function or JavaScript string.

`Footer` is a non-standard component that is automatically appended to `document.body`, so it does not support `id` or `parent` parameters.
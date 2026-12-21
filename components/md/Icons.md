## API - useStyles
```javascript
Icons.useStyles()
```

## API - create

```javascript
Icons.create({
    parent: "",
    id: "",
    icons: [
        {
            source: ""
        }
    ]
})
```

- `id`: Unique identifier used to reference and manipulate the icons container.
- `parent`: Parent element to which the icons container will be appended. Accepts either a CSS selector string or a DOM element.
- `icons`: Array of icon objects.
    - `source`: Icon image source.
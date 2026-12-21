## API - useStyles
```javascript
TrainFormation.useStyles()
```

## API - create
```javascript
TrainFormation.create({
    parent: "",
    id: "",
    objects: [
        {
            type: ""
        }
    ]
})
```

- `parent`: Parent element. Accepts either a CSS selector string or a DOM element
- `id`: Unique identifier used to reference and manipulate the DOM element
- `objects`: Array of train formation objects
    - `type`: Type of train formation object. Accepted values: `locomotive`, `unit-right`, `unit-left`
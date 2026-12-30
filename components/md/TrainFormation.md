```javascript
const trainFormation = new TrainFormation({
    parent: "",
    objects: [
        {
            type: ""
        }
    ]
})
```

- `parent`: Parent element. Accepts either a CSS selector string or a DOM element
- `objects`: Array of train formation objects
    - `type`: Type of train formation object. Accepted values: `locomotive`, `unit-right`, `unit-left`
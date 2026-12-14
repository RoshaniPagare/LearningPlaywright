# Chapter 1 — JavaScript Basics

JavaScript is the programming language used for the examples in this repository. Node.js executes JavaScript outside a browser, making it possible to run and test lessons directly from the terminal.

## Files

| File | Purpose |
|---|---|
| `01_Basics.js` | Prints a welcome message with `console.log()`. |
| `02_JS.js` | Demonstrates variables, a loop, a function call, and `process.platform`. |
| `03_JS_Verify_Setup.js` | Prints the operating system, CPU architecture, and Node.js version. |
| `04_HotCode.js` | Defines a function and repeatedly calls it inside a loop. |

## Concepts covered

### `01_Basics.js`

`console.log()` sends text to the terminal.

```javascript
console.log("Hello Roshani,welcome to learning Playwright");
```

### `02_JS.js`

The example combines a `let` variable, a `for` loop, a function declaration, and Node.js process information.

### `03_JS_Verify_Setup.js`

Node.js exposes environment information through `process`:

```javascript
console.log(process.platform);
console.log(process.arch);
console.log("node version: " + process.version);
```

### `04_HotCode.js`

```javascript
function add(a, b) {
    return a + b;
}

let result;
for (let i = 0; i < 10000; i++) {
    result = add(i, i + 1);
}
console.log("After 10000 calls:", result);
```

## How to run

```bash
node chapter_01_Basics/01_Basics.js
node chapter_01_Basics/03_JS_Verify_Setup.js
node chapter_01_Basics/04_HotCode.js
```

## Takeaway

Use `console.log()` to inspect values, `process` to inspect the Node.js environment, and functions and loops to organize repeated work.

## Additional Links

- [JavaScript documentation](https://developer.mozilla.org/docs/Web/JavaScript)
- [Node.js documentation](https://nodejs.org/docs/latest/api/)

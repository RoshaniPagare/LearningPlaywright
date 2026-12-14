# Chapter 9 — User Input

Browser and terminal input is commonly received as a string. Numeric input must usually be converted before arithmetic or strict number comparisons.

## Files

| File | Purpose |
|---|---|
| `68_userInput.js` | Browser `prompt()` example that converts input and checks even/odd. |
| `69_NodeJs_readline.js` | Built-in Node.js terminal input using `readline`. |
| `70_promptsync.js` | Synchronous terminal input using `prompt-sync`. |

## Concepts covered

### Browser `prompt()`

```javascript
let num = prompt("Enter a number");
num = Number(num);

if (num % 2 === 0) {
    console.log(num + " is even");
}
else {
    console.log(num + " is odd");
}
```

Browser `prompt()` is not available in plain Node.js.

### Node.js `readline`

```javascript
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
```

### `prompt-sync`

```javascript
const prompt = require("prompt-sync")();
let num = Number(prompt("Enter a number: "));
```

Install dependencies with `npm install` before running `70_promptsync.js`.

## How to run

```bash
node chapter_09_UserInput.js/69_NodeJs_readline.js
node chapter_09_UserInput.js/70_promptsync.js
```

Run `68_userInput.js` in a browser page or browser console that supports `prompt()`.

## Takeaway

Use `Number()`, `parseInt()`, or `parseFloat()` when converting input to numeric values, and validate converted values before calculations.

## Additional Links

- [MDN: prompt](https://developer.mozilla.org/docs/Web/API/Window/prompt)
- [Node.js readline](https://nodejs.org/api/readline.html)

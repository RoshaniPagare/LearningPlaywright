# Chapter 10 — Loops

Loops repeat a block of code. JavaScript provides `for`, `while`, `do...while`, and collection-oriented iteration patterns.

## Files

| Range | Purpose |
|---|---|
| `71_for_loop.js` – `74_for_loop_IQ2.js` | Basic `for` loops and interview conditions. |
| `75_For_IN_Of_Each.js` | Reserved for `for...in`, `for...of`, and `forEach()` examples. |
| `76_while_loop.js` – `82_IQ4.js` | `while`, `do...while`, countdown, retry, and `continue` examples. |

## Concepts covered

### `for` loop

```javascript
for (let i = 0; i < 5; i++) {
    console.log(i);
}
```

The loop initializes `i`, checks `i < 5`, executes the body, and increments `i`.

### `while` loop

```javascript
let attempt = 0;
while (attempt < 3) {
    console.log(attempt);
    attempt++;
}
```

The condition is checked before each iteration.

### `do...while` loop

```javascript
let retry = 0;
do {
    console.log(retry);
    retry++;
} while (retry <= 4);
```

The body executes at least once because the condition is checked after the first iteration.

### `continue`

```javascript
for (let i = 0; i < 3; i++) {
    if (i === 1) continue;
    console.log(i);
}
```

## Loop cheatsheet

| Loop | Condition timing | Typical use |
|---|---|---|
| `for` | Before each iteration | Known or counter-based iteration |
| `while` | Before each iteration | Continue until an external condition changes |
| `do...while` | After first iteration | Guarantee at least one execution |

## How to run

```bash
node chapter_10_Loops/71_for_loop.js
node chapter_10_Loops/76_while_loop.js
node chapter_10_Loops/77_do_while.js
node chapter_10_Loops/79_IQ.js
node chapter_10_Loops/81_IQ3.js
```

## Takeaway

Every loop needs a progress or termination mechanism. Verify the condition and counter update before running examples that may appear infinite.

## Additional Links

- [MDN: Loops and iteration](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Loops_and_iteration)
- [MDN: for statement](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/for)

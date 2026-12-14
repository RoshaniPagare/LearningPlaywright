# Chapter 10: Loops

## Topics
- `for` loops
- Interview-style for-loop conditions
- `for...in`, `for...of`, and `forEach()`
- `while` loops
- `do...while` loops
- `continue` statements
- Infinite-loop risks and loop control

## Files
- `71_for_loop.js` — prints `0` through `4`.
- `72_for_loop_2.js` — prints ranges using named loop counters.
- `73_IQ_for_loop.js` — for-loop condition interview example.
- `74_for_loop_IQ2.js` — gift/grade-style loop conditions and an infinite-loop interview example.
- `75_For_IN_Of_Each.js` — reserved for `for...in`, `for...of`, and `forEach()` examples; currently empty.
- `76_while_loop.js` — counting up with `while` loops.
- `77_do_while.js` — basic `do...while` behavior and a one-execution comparison.
- `78_do_while_2.js` — retry-style `do...while` example.
- `79_IQ.js` — countdown using a `while` loop.
- `80_IQ2.js` — `do...while` with a decreasing counter.
- `81_IQ3.js` — skips an iteration with `continue`.
- `82_IQ4.js` — loop truthiness and body execution with while and do-while examples.

## Run an Example
```bash
node chapter_10_Loops/71_for_loop.js
node chapter_10_Loops/76_while_loop.js
node chapter_10_Loops/77_do_while.js
node chapter_10_Loops/81_IQ3.js
```

## Key Reminder
A `for` loop follows this structure:

```javascript
for (initialization; condition; increment) {
    // repeated code
}
```

Before running interview examples, check that the condition changes toward termination. A missing condition or missing counter update can create an infinite loop.

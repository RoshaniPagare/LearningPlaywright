# Chapter 7 — If and Else

Conditional statements decide which code executes based on a boolean condition. They are essential for test assertions, API validation, login rules, grades, and real-world branching.

## Files

| Range | Purpose |
|---|---|
| `48_if_else.js` – `50_REAL_if_else.js` | Basic, chained, nested, and real-world conditions. |
| `51_API_If_Else.js` – `53_if_else_real.js` | API status and login/account conditions. |
| `54_IQ.js` – `55_IQ.js` | Interview-style condition questions. |
| `56_even_odd_nember.js` – `58_leap_year.js` | Parity, grades, and leap-year calculations. |

## Concepts covered

### Basic if/else

```javascript
let age = 20;

if (age >= 18) {
    console.log("Adult");
}
else {
    console.log("Minor");
}
```

### else-if ladder

```javascript
if (marks >= 90) console.log("A");
else if (marks >= 80) console.log("B");
else if (marks >= 70) console.log("C");
else console.log("Fail");
```

### Leap-year rule

```javascript
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("Leap year");
}
```

### Truthy and falsy values

Falsy values include `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`. Every other value is usually truthy.

## How to run

```bash
node chapter_07_if_else/48_if_else.js
node chapter_07_if_else/51_API_If_Else.js
node chapter_07_if_else/56_even_odd_nember.js
node chapter_07_if_else/57_Grade_calculator.js
node chapter_07_if_else/58_leap_year.js
```

## Takeaway

Order conditions from specific to general, use strict comparisons, and provide a final `else` for unmatched or invalid cases.

## Additional Links

- [MDN: if...else](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/if...else)
- [MDN: Control flow](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Control_flow_and_error_handling)

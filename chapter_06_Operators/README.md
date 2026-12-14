# Chapter 6 — Operators

Operators assign, calculate, compare, combine, and inspect values. For test automation, understanding type coercion, precedence, ternary expressions, and increment behavior prevents false-positive checks and subtle bugs.

## Files

| Range | Purpose |
|---|---|
| `29_AssignementOperator.js` – `33_IQ_Compound_Operators.js` | Assignment, arithmetic, modulus, exponentiation, and compound assignment. |
| `34_Comparision_Operators.js` – `38_Confusing_Comparision.js` | Loose and strict comparisons and coercion gotchas. |
| `39_Logical_Operators.js` – `43_null_operator.js` | Logical, string, ternary, `typeof`, and null comparisons. |
| `44_increament_decreament.js` – `47_Advanced_Increament_OP.js` | Prefix, postfix, and advanced increment/decrement behavior. |

## Concepts covered

### Assignment and arithmetic

```javascript
let x = 10;
x += 5;
console.log(x); // 15

let remainder = 13 % 7;
let power = 2 ** 3;
```

### `==` versus `===`

```javascript
console.log(5 == "5");  // true — loose comparison coerces types
console.log(5 === "5"); // false — strict comparison checks type and value
```

Prefer `===` and `!==` for test validation.

### Logical and ternary operators

```javascript
console.log(true && false); // false
console.log(true || false); // true

let result = 200 === 200 ? "PASS" : "FAIL";
```

### Increment and decrement

| Expression | Returned value | Variable after evaluation |
|---|---|---|
| `++a` | New value | Incremented |
| `a++` | Old value | Incremented |
| `--a` | New value | Decremented |
| `a--` | Old value | Decremented |

## `==` vs `===` — cheatsheet

| Comparison | Loose `==` | Strict `===` |
|---|---|---|
| `42 == "42"` | `true` | `false` |
| `0 == ""` | `true` | `false` |
| `null == undefined` | `true` | `false` |
| `NaN == NaN` | `false` | `false` |

## How to run

```bash
node chapter_06_Operators/29_AssignementOperator.js
node chapter_06_Operators/38_Confusing_Comparision.js
node chapter_06_Operators/41_Ternary_Operator.js
node chapter_06_Operators/44_increament_decreament.js
node chapter_06_Operators/47_Advanced_Increament_OP.js
```

## Takeaway

Use strict equality by default, understand JavaScript coercion, and predict pre/post increment values before using them in expressions or loop counters.

## Additional Links

- [MDN: Expressions and operators](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Expressions_and_operators)
- [MDN: Equality comparisons](https://developer.mozilla.org/docs/Web/JavaScript/Equality_comparisons_and_sameness)

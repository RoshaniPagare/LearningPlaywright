# Chapter 5 — Literals

A literal is a value written directly in source code. This chapter covers number, string, boolean, `null`, `undefined`, template literals, and quote styles.

## Files

| Range | Purpose |
|---|---|
| `22_Literal.js` – `24_Literal_all.js` | Basic literals and `typeof`. |
| `25_Literal_Number_all.js` | Number formats and special numeric values. |
| `26_String.js` – `28_Backtick_single_double.js` | Strings, quote styles, and template literals. |

## Concepts covered

### Basic literals

```javascript
let age = 25;
let name = "Roshani";
let isStudent = false;
let empty = null;
let missing;
```

### `null` versus `undefined`

`undefined` means no assigned value was found. `null` is an intentional empty or missing value.

### Number literals

JavaScript supports integers, decimals, scientific notation, hexadecimal, binary, octal, and special numeric values.

```javascript
let integer = 42;
let decimal = 3.14;
let exponent = 1e3;
let hex = 0xFF;
let binary = 0b1010;
let octal = 0o744;
```

### Template literals

```javascript
let firstname = "Roshani";
let lastname = "Pagare";
let fullname = `${firstname} ${lastname}`;
console.log(fullname);
```

## Literal cheatsheet

| Literal | Example | Typical type |
|---|---|---|
| Number | `42`, `3.14` | `number` |
| String | `"hello"`, `'hello'` | `string` |
| Boolean | `true`, `false` | `boolean` |
| Null | `null` | `object` from legacy `typeof` behavior |
| Undefined | `undefined` | `undefined` |

## How to run

```bash
node chapter_05_Literal/22_Literal.js
node chapter_05_Literal/23_null_vs_undeifned.js
node chapter_05_Literal/25_Literal_Number_all.js
node chapter_05_Literal/27_template_literal.js
node chapter_05_Literal/28_Backtick_single_double.js
```

## Takeaway

Use template literals for dynamic text, `null` for intentional absence, and `typeof` when a value's type needs verification.

## Additional Links

- [MDN: Grammar and types](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Grammar_and_types)
- [MDN: Template literals](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals)

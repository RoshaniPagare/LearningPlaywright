# Chapter 4 — Types of Variables

JavaScript variable declarations control reassignment, scope, and initialization behavior. This chapter compares `var`, `let`, and `const`, then demonstrates hoisting and the Temporal Dead Zone.

## Files

| Range | Purpose |
|---|---|
| `09_var_let_const.js` – `13_const.js` | Declaring variables and comparing reassignment. |
| `14_Var_FunctionScoped.js` – `15_let_BlockedScoped.js` | Function scope versus block scope. |
| `16_Hoisting.js` – `20_const_hoisting.js` | Hoisting, function hoisting, and TDZ behavior. |

## Concepts covered

### `var`, `let`, and `const`

```javascript
var browser = "Chrome";
let retryCount = 3;
const baseUrl = "https://example.com";
```

`var` and `let` can be reassigned. `const` cannot be reassigned.

### Scope

- `var` is function-scoped.
- `let` is block-scoped.
- `const` is block-scoped.

### Hoisting and TDZ

```javascript
console.log(greeting);
var greeting = "Hello";
```

The `var` declaration is hoisted, but its value remains `undefined` until assignment. `let` and `const` are accessed from the Temporal Dead Zone until initialized.

## Scope cheatsheet

| Declaration | Scope | Reassignable | Hoisting behavior |
|---|---|---|---|
| `var` | Function | Yes | Initialized as `undefined` before assignment |
| `let` | Block | Yes | TDZ until initialized |
| `const` | Block | No | TDZ until initialized |

## How to run

```bash
node chapter_04_TypesOfVariables/09_var_let_const.js
node chapter_04_TypesOfVariables/14_Var_FunctionScoped.js
node chapter_04_TypesOfVariables/15_let_BlockedScoped.js
node chapter_04_TypesOfVariables/18_let_Hoisting_TDZ.js
node chapter_04_TypesOfVariables/20_const_hoisting.js
```

## Takeaway

Prefer `const` by default, use `let` when reassignment is required, and avoid `var` unless function-scoped behavior is specifically needed.

## Additional Links

- [MDN: let](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/let)
- [MDN: const](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/const)

# Chapter 2 — JavaScript Concepts

This chapter introduces variables, identifier rules, naming conventions, and comments.

## Files

| File | Purpose |
|---|---|
| `05_JS_Basics.js` | Declares a `var` variable and prints it. |
| `06_Identifier_Rules.js` | Demonstrates valid and invalid JavaScript identifiers. |
| `07_Identifier_Names_Part2.js` | Compares common naming styles. |
| `08_JS_Comments.js` | Demonstrates single-line and multiline comments. |

## Concepts covered

### `05_JS_Basics.js`

```javascript
var v = 10;
console.log(v);
```

### `06_Identifier_Rules.js`

Identifiers may start with a letter, `_`, or `$`. Reserved keywords, starting digits, spaces, and most special characters are invalid. JavaScript identifiers are case-sensitive.

```javascript
var dollar = 10;
var _underscore = 20;
var $3 = 60;
var myVar = 100;
var MyVar = 110;
```

### `07_Identifier_Names_Part2.js`

```javascript
var firstName = "Roshani";
var FullName = "Roshani Pagare";
var first_name = "Akanksha";
var MAX_VALUE = 100;
```

Common styles include camelCase, PascalCase, snake_case, and SCREAMING_SNAKE_CASE. Kebab-case is invalid for JavaScript identifiers.

### `08_JS_Comments.js`

```javascript
// Single-line comment

/*
Multiline comment
*/
```

## How to run

```bash
node chapter_02_Javascript_Concepts/05_JS_Basics.js
node chapter_02_Javascript_Concepts/06_Identifier_Rules.js
node chapter_02_Javascript_Concepts/07_Identifier_Names_Part2.js
node chapter_02_Javascript_Concepts/08_JS_Comments.js
```

## Takeaway

Use descriptive identifiers and one consistent naming convention throughout a project.

## Additional Links

- [MDN: Lexical grammar](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar)

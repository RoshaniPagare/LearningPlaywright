# Chapter 11 — Arrays

Arrays store ordered collections of values. This chapter covers array literals, constructors, indexing, `at()`, adding and removing elements, and mixed-type arrays.

## Files

| File | Purpose |
|---|---|
| `83_Arrays.js` | Creates arrays with literals, reads elements by index, and stores mixed types. |
| `84_Arrays1.js` | Compares array creation with literals, `new Array()`, `Array.of()`, and `Array.from()`. |
| `85_Access_Array.js` | Uses positive and negative indexing with `at()`, modifies elements, and appends by index. |
| `86_Arrays_Adding_Removing.js` | Demonstrates `push`, `pop`, `unshift`, and `shift`. |
| `87_Add_Remove_part2.js` | Reserved for additional add/remove examples; this file is currently empty. |

## Concepts covered

### Array literals and mixed types

```javascript
let fresh_fruits = ["apple", "banana", "cherry"];
let mixed = [1, "Hello", true, null];

console.log(fresh_fruits[0]); // apple
console.log(fresh_fruits[3]); // undefined
```

Arrays can hold any combination of values, and reading an index that does not exist returns `undefined`.

### Creating arrays

```javascript
let browsers = ["Chrome", "Firefox", "Safari"];
let scores = new Array(1, 2, 3);
let numbers = Array.of(10, 20, 30, 40);
let chars = Array.from("Hello");
let num = Array.from("123", Number);
```

Array literals are the preferred shorthand. `new Array(n)` creates an array with `n` empty slots, while `Array.of()` and `Array.from()` create arrays from arguments or iterables.

### Accessing and modifying elements

```javascript
let statuses = ["pass", "fail", "skip"];

console.log(statuses[0]);
console.log(statuses.at(-1)); // skip

statuses[0] = "blocked";
statuses[3] = "Stucked";
```

Negative indices are not supported with brackets, but `at(-1)` reads from the end of the array. Assigning to an index beyond the current length extends the array.

### Adding and removing elements

```javascript
let arr = [1, 2, 3];

arr.push(4);
arr.pop();
arr.unshift(0);
arr.shift();
```

`push` and `pop` work at the end of the array; `unshift` and `shift` work at the beginning. All four modify the original array.

## Array methods cheatsheet

| Method | Position | Effect | Returns |
|---|---|---|---|
| `push()` | End | Adds elements | New length |
| `pop()` | End | Removes last element | Removed element |
| `unshift()` | Start | Adds elements | New length |
| `shift()` | Start | Removes first element | Removed element |
| `at()` | Any index | Reads element | Element or `undefined` |

## How to run

```bash
node chapter_11_Arrays/83_Arrays.js
node chapter_11_Arrays/84_Arrays1.js
node chapter_11_Arrays/85_Access_Array.js
node chapter_11_Arrays/86_Arrays_Adding_Removing.js
```

## Takeaway

Prefer array literals for fixed values, use `at()` for end-relative access, and remember that `push`/`pop`/`unshift`/`shift` mutate the original array.

## Additional Links

- [MDN: Arrays](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN: Array.prototype.at](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/at)

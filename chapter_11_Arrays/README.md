# Chapter 11 — Arrays

Arrays store ordered collections of values. This chapter covers array literals, constructors, indexing, `at()`, adding and removing elements, searching, iterating, and transforming arrays.

## Files

| File | Purpose |
|---|---|
| `83_Arrays.js` | Creates arrays with literals, reads elements by index, and stores mixed types. |
| `84_Arrays1.js` | Compares array creation with literals, `new Array()`, `Array.of()`, and `Array.from()`. |
| `85_Access_Array.js` | Uses positive and negative indexing with `at()`, modifies elements, and appends by index. |
| `86_Arrays_Adding_Removing.js` | Demonstrates `push`, `pop`, `unshift`, and `shift`. |
| `87_Add_Remove_part2.js` | Uses `splice()` to remove and insert elements, and adds multiple values with `push()`. |
| `88_RealTime_Example.js` | Applies add/remove methods to a browsers list and loops to find `Opera`. |
| `89_searching_IndexOf.js` | Searches with `indexOf`, `lastIndexOf`, `includes`, `find`, `findIndex`, `findLast`, and `findLastIndex`. |
| `90_Iterate.js` | Iterates with `for`, `for...of`, `for...in`, `forEach`, and `.entries()`. |
| `91_Transform_Array.js` | Transforms arrays with `map`, `filter`, `reduce`, and `flat`. |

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

### Removing and inserting with splice

```javascript
let arr = [1, 2, 3, 4, 5, 6];

arr.splice(3, 2);      // remove 2 elements starting at index 3
arr.splice(2, 1, 10);  // replace element at index 2 with 10
arr.splice(4, 0, 500); // insert 500 at index 4 without removing
```

`splice(start, deleteCount, ...items)` removes and/or inserts elements in place and returns the removed elements.

### Searching arrays

```javascript
let results = ["pass", "fail", "error", "pass", "fail"];

results.indexOf("pass");      // 0 (first occurrence)
results.lastIndexOf("pass");  // 3 (last occurrence)
results.includes("error");    // true

let nums = [10, 20, 30, 40, 50];
nums.find(n => n > 30);       // 40 (first match)
nums.findIndex(n => n > 30);  // 3
nums.findLast(x => x < 25);   // searches from the end
```

`indexOf`/`lastIndexOf` return an index or `-1`, `includes` returns a boolean, and `find`/`findIndex`/`findLast`/`findLastIndex` work with a callback condition.

### Iterating arrays

```javascript
let tests = ["LogIn", "Checkout", "Search"];

for (let i = 0; i < tests.length; i++) {}      // classic loop
for (let value of tests) {}                    // values
for (let index in tests) {}                    // indexes
tests.forEach((value, index) => {});           // value + index
for (let [index, value] of tests.entries()) {} // index + value
```

Use `for...of` or `forEach` when you only need values; use `for...in` or `.entries()` when you also need indexes.

### Transforming arrays

```javascript
let scores = [45, 82, 91, 60, 73];

scores.map(s => (s > 70 ? "Pass" : "Fail"));  // new array of the same size
scores.filter(s => s > 70);                   // only matching elements
scores.reduce((x, y) => x + y, 0);            // accumulate to one value

[[1, 3], [2, 4], [5]].flat();                 // [1, 3, 2, 4, 5]
```

`map` transforms every element, `filter` keeps elements that satisfy a condition, `reduce` combines all elements into one value, and `flat` unwraps nested arrays.

## Array methods cheatsheet

| Method | Position | Effect | Returns |
|---|---|---|---|
| `push()` | End | Adds elements | New length |
| `pop()` | End | Removes last element | Removed element |
| `unshift()` | Start | Adds elements | New length |
| `shift()` | Start | Removes first element | Removed element |
| `splice()` | Any index | Removes/inserts elements | Removed elements |
| `at()` | Any index | Reads element | Element or `undefined` |
| `indexOf()` / `lastIndexOf()` | Search | Finds first/last index | Index or `-1` |
| `includes()` | Search | Checks presence | `true` / `false` |
| `find()` / `findLast()` | Search | Finds first/last match | Element or `undefined` |
| `findIndex()` / `findLastIndex()` | Search | Finds first/last match index | Index or `-1` |
| `map()` | Transform | Applies a rule to each element | New array |
| `filter()` | Transform | Keeps matching elements | New array |
| `reduce()` | Transform | Accumulates to one value | Single value |
| `flat()` | Transform | Flattens nested arrays | New array |

## How to run

```bash
node chapter_11_Arrays/83_Arrays.js
node chapter_11_Arrays/84_Arrays1.js
node chapter_11_Arrays/85_Access_Array.js
node chapter_11_Arrays/86_Arrays_Adding_Removing.js
node chapter_11_Arrays/87_Add_Remove_part2.js
node chapter_11_Arrays/88_RealTime_Example.js
node chapter_11_Arrays/89_searching_IndexOf.js
node chapter_11_Arrays/90_Iterate.js
node chapter_11_Arrays/91_Transform_Array.js
```

## Takeaway

Prefer array literals for fixed values, use `at()` for end-relative access, and remember that `push`/`pop`/`unshift`/`shift`/`splice` mutate the original array. Use `indexOf`/`includes`/`find` for searching, `for...of`/`forEach` for iterating, and `map`/`filter`/`reduce`/`flat` for transforming arrays.

## Additional Links

- [MDN: Arrays](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN: Array.prototype.at](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/at)

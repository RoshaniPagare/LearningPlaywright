# Practice Tasks

These exercises apply JavaScript operators and conditional logic to practical interview and test-automation scenarios.

## Files

| Folder | Purpose |
|---|---|
| `Task1_Chapter_06_Ternary_Operator` | Maximum-value exercises using ternary operators. |
| `Task2_Chapter_06` | Mixed increment and decrement expression practice. |
| `Task3_chapter_07_If_Else` | Bug severity, HTTP status, build health, login lockout, and test verdict exercises. |
| `Task_4_chapter_10_If_else_loop` | Triangle classification with `if-else`. |
| `Task_4_chapter_10_If_else_loop/Task_4.2_FizzBuzz.js` | Prints numbers from 1 to 100; replaces multiples of 3 with "Fizz", multiples of 5 with "Buzz", and both with "FizzBuzz". |

## Concepts covered

### Ternary operator

```javascript
let maximum = a > b ? a : b;
```

Nested ternary expressions can find the largest of three values, but readability becomes important.

### Increment and decrement

The task combines pre-increment and post-increment operations. Track the variable after every operation and evaluate expressions from left to right.

### Conditional practice

The if-else tasks classify ranges, status codes, build health, login attempts, and test results.

```javascript
if (actual === expected) {
    console.log("Test Passed");
}
else {
    console.log("Test Failed");
}
```

## How to run

```bash
node Tasks/Task1_Chapter_06_Ternary_Operator/Task1_Ternary_Operator.js
node Tasks/Task2_Chapter_06/Task2_Chapter_06_increment_decreament.js
node 'Tasks/Task3_chapter_07_If_Else/Bug Severity Classifier.js'
node 'Tasks/Task3_chapter_07_If_Else/HTTP Status Code Categorizer.js'
node 'Tasks/Task_4_chapter_10_If_else_loop/Task_4.1_Identify_tringle.js'
node 'Tasks/Task_4_chapter_10_If_else_loop/Task_4.2_FizzBuzz.js'
```

## Takeaway

Practice range boundaries, strict equality, operator precedence, and loop/branch termination before applying these patterns to Playwright test code.

## Additional Links

- [JavaScript MDN](https://developer.mozilla.org/docs/Web/JavaScript)
- [Playwright documentation](https://playwright.dev/docs/intro)

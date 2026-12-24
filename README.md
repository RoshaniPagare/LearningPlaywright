# Learning Playwright

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=000000)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=playwright&logoColor=ffffff)](https://playwright.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=ffffff)](https://nodejs.org/)

> A practical, chapter-by-chapter learning repository for JavaScript fundamentals and Playwright automation.

This repository is my hands-on companion for learning JavaScript and building strong test automation foundations. Code from each lesson is kept as a runnable example so concepts can be read, executed, and practiced locally.

> Content continues to grow as new chapters and practice tasks are added.

## What You'll Learn

- JavaScript fundamentals — variables, scope, hoisting, literals, and operators
- Control flow — conditions, switch cases, and user input
- Core programming skills — loops, arrays, functions, and interview-style exercises
- Test automation foundations — Playwright concepts and practical automation workflows
- Modern QA — debugging, browser automation, and maintainable test design

## Curriculum Roadmap

| Chapter | Topic | Status |
|---|---|---|
| 01 | [JavaScript Basics](chapter_01_Basics/README.md) | ✅ Available |
| 02 | [JavaScript Concepts](chapter_02_Javascript_Concepts/README.md) | ✅ Available |
| 03 | [Identifier Rules & VS Code Shortcuts](chapter_03_Identifier_Literals/README.md) | ✅ Available |
| 04 | [Types of Variables](chapter_04_TypesOfVariables/README.md) | ✅ Available |
| 05 | [Literals](chapter_05_Literal/README.md) | ✅ Available |
| 06 | [Operators](chapter_06_Operators/README.md) | ✅ Available |
| 07 | [If / Else](chapter_07_if_else/README.md) | ✅ Available |
| 08 | [Switch Case](chapter_08_Switch_Case/README.md) | ✅ Available |
| 09 | [User Input](chapter_09_UserInput.js/README.md) | ✅ Available |
| 10 | [Loops](chapter_10_Loops/README.md) | ✅ Available |
| 11 | [Arrays](chapter_11_Arrays/README.md) | ✅ Available |

## Repository Structure

```text
LearningPlaywright/
├── chapter_01_Basics/
├── chapter_02_Javascript_Concepts/
├── chapter_03_Identifier_Literals/
├── chapter_04_TypesOfVariables/
├── chapter_05_Literal/
├── chapter_06_Operators/
├── chapter_07_if_else/
├── chapter_08_Switch_Case/
├── chapter_09_UserInput.js/
├── chapter_10_Loops/
├── chapter_11_Arrays/
├── Tasks/
│   ├── Task1_Chapter_06_Ternary_Operator/
│   ├── Task2_Chapter_06/
│   ├── Task3_chapter_07_If_Else/
│   └── Task_4_chapter_10_If_else_loop/
└── README.md
```

Each chapter contains a local `README.md` describing the topics, files, and commands for that chapter.

## Quick Start

### Prerequisites

| Tool | Recommended Version | Purpose |
|---|---:|---|
| Node.js | 18+ LTS | Run JavaScript examples |
| npm | Bundled with Node.js | Package management |
| Git | Latest | Clone and contribute |
| VS Code | Latest | Recommended editor |

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/RoshaniPagare/LearningPlaywright.git
cd LearningPlaywright

# 2. Verify Node.js
node --version

# 3. Run an example
node chapter_01_Basics/01_Basics.js
```

If you add Playwright tests later:

```bash
npm init playwright@latest
npx playwright install
```

## Weekly Learning Plan

| Week | Topic | Goal |
|---|---|---|
| 1 | Basics & setup | Run JavaScript and understand console output |
| 2 | Variables & hoisting | Master `var`, `let`, `const`, scope, and TDZ |
| 3 | Identifiers & literals | Read and write valid JavaScript values |
| 4 | Operators | Understand expressions, comparisons, and ternary logic |
| 5 | Control flow | Use `if`, `else`, `switch`, and decision logic |
| 6 | Practice tasks | Apply concepts to realistic coding problems |

## Chapter Overview

### Chapter 1 — JavaScript Basics

Location: `chapter_01_Basics/`

Covers setup verification, console output, JavaScript basics, and hot-code experiments.

```bash
node chapter_01_Basics/01_Basics.js
node chapter_01_Basics/03_JS_Verify_Setup.js
```

### Chapter 2 — JavaScript Concepts

Location: `chapter_02_Javascript_Concepts/`

Covers JavaScript fundamentals, identifier rules and names, and comments.

```bash
node chapter_02_Javascript_Concepts/06_Identifier_Rules.js
node chapter_02_Javascript_Concepts/08_JS_Comments.js
```

### Chapter 3 — Identifiers & Editor Shortcuts

Location: `chapter_03_Identifier_Literals/`

Includes VS Code shortcut references for macOS and Windows.

### Chapter 4 — Types of Variables

Location: `chapter_04_TypesOfVariables/`

Covers `var`, `let`, `const`, functions, scope, hoisting, and the Temporal Dead Zone.

```bash
node chapter_04_TypesOfVariables/16_Hoisting.js
node chapter_04_TypesOfVariables/18_let_Hoisting_TDZ.js
```

### Chapter 5 — Literals

Location: `chapter_05_Literal/`

Covers strings, numbers, booleans, `null`, `undefined`, template literals, and quote styles.

```bash
node chapter_05_Literal/22_Literal.js
node chapter_05_Literal/27_template_literal.js
```

### Chapter 6 — Operators

Location: `chapter_06_Operators/`

Covers assignment, arithmetic, modulus, exponentiation, comparisons, logical operators, ternary expressions, `typeof`, and increment/decrement behavior.

```bash
node chapter_06_Operators/41_Ternary_Operator.js
node chapter_06_Operators/43_null_operator.js
node chapter_06_Operators/44_increament_decreament.js
```

### Chapter 7 — If / Else

Location: `chapter_07_if_else/`

Covers basic conditions, else-if ladders, API-style decisions, even/odd checks, grades, and leap years.

```bash
node chapter_07_if_else/57_Grade_calculator.js
node chapter_07_if_else/58_leap_year.js
```

### Chapter 8 — Switch Case

Location: `chapter_08_Switch_Case/`

Covers `switch`, `case`, `break`, `default`, fall-through, grouped cases, strict matching, and interview-style questions.

```bash
node chapter_08_Switch_Case/59_switch_case.js
node chapter_08_Switch_Case/67_IQ4.js
```

> Switch statements use strict equality: `case` values must match both type and value.

### Chapter 9 — User Input

Location: `chapter_09_UserInput.js/`

This folder covers three ways to read input in JavaScript:

- Browser `prompt()` input
- Node.js built-in `readline` input
- Terminal input with `prompt-sync`

```bash
node chapter_09_UserInput.js/69_NodeJs_readline.js
node chapter_09_UserInput.js/70_promptsync.js
```

### Chapter 10 — Loops

Location: `chapter_10_Loops/`

Covers `for`, `while`, and `do...while` loops, counters, conditions, increments, decrements, `continue`, and interview-style loop behavior. It also reserves a file for `for...in`, `for...of`, and `forEach()` examples.

```bash
node chapter_10_Loops/71_for_loop.js
node chapter_10_Loops/76_while_loop.js
node chapter_10_Loops/77_do_while.js
node chapter_10_Loops/81_IQ3.js
```

> Some interview examples intentionally demonstrate missing conditions or counters. Analyze and terminate these carefully; they can run indefinitely.

### Chapter 11 — Arrays

Location: `chapter_11_Arrays/`

Covers array literals, constructors, methods (`push`, `pop`, `unshift`, `shift`, `splice`), indexing, `at()`, searching, iterating, and transforming arrays.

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

## Practice Tasks

### Practice Task Details

| Task | Problem and expected learning |
|---|---|
| `Task1_Chapter_06_Ternary_Operator.js` | Finds the maximum of two numbers, then finds the maximum of three numbers using nested ternary expressions. |
| `Task2_Chapter_06_increment_decreament.js` | Predicts the final value of a mixed pre-increment and post-increment expression. |
| `Bug Severity Classifier.js` | Converts an impact score to Critical, High, Medium, Low, or Invalid using range checks. |
| `HTTP Status Code Categorizer.js` | Categorizes status codes into Success, Redirection, Client Error, Server Error, or Invalid. |
| `Build Health Reporter.js` | Converts a test-pass percentage into Green, Stable, Unstable, or Broken Build, with deployment-block guidance. |
| `Login_Lockout After_Failed_Attempts.js` | Reports successful login, attempts remaining, or an account lock at three failed attempts. |
| `Test Case_Pass_Fail_Verdict.js` | Uses strict equality to compare actual and expected test results and print a passed or failed verdict. |
| `Task_4.1_Identify_tringle.js` | Classifies three side lengths as equilateral or isosceles using `if-else`; the isosceles branch needs correction and scalene logic may still need to be completed. |

Location: `Tasks/`

```bash
node Tasks/Task1_Chapter_06_Ternary_Operator/Task1_Ternary_Operator.js
node Tasks/Task2_Chapter_06/Task2_Chapter_06_increment_decreament.js
node 'Tasks/Task3_chapter_07_If_Else/Bug Severity Classifier.js'
node 'Tasks/Task3_chapter_07_If_Else/HTTP Status Code Categorizer.js'
node 'Tasks/Task3_chapter_07_If_Else/Build Health Reporter.js'
node 'Tasks/Task3_chapter_07_If_Else/Login_Lockout After_Failed_Attempts.js'
node 'Tasks/Task3_chapter_07_If_Else/Test Case_Pass_Fail_Verdict.js'
node 'Tasks/Task_4_chapter_10_If_else_loop/Task_4.1_Identify_tringle.js'
```

## Useful Commands

```bash
# Run JavaScript
node <file.js>

# Run a chapter example
node chapter_06_Operators/41_Ternary_Operator.js

# Git workflow
git status
git add -A
git commit -m "docs: update learning notes"
git push

# Playwright
npm init playwright@latest
npx playwright test
npx playwright test --ui
npx playwright codegen <url>
npx playwright show-report
```

## Recommended Study Habit

| Time | Activity |
|---|---|
| Study session | Read the concept and run every example |
| Next day | Modify one example and predict the result |
| After practice | Solve an interview-style coding question |
| Weekend | Review the chapter and explain it aloud |

> Do not move to the next chapter until you can explain the previous one clearly.

## Resources

- [JavaScript MDN Documentation](https://developer.mozilla.org/docs/Web/JavaScript)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [VS Code Keyboard Shortcuts](https://code.visualstudio.com/docs/getstarted/keybindings)

## Project Info

| Item | Details |
|---|---|
| Author | Roshani Pagare |
| Repository | [RoshaniPagare/LearningPlaywright](https://github.com/RoshaniPagare/LearningPlaywright) |
| Stack | JavaScript · Node.js · Playwright |
| Status | Actively expanding |

Happy learning and keep automating with confidence! 🚀

## Detailed Exercise Guide

The examples are designed to be read and run one at a time. Begin with the earliest file in a chapter, observe the console output, change a value, and run the file again.

### Chapter 1 — JavaScript and Node.js Basics

| Exercise | What it demonstrates |
|---|---|
| `01_Basics.js` | Uses `console.log()` to print a welcome message. |
| `02_JS.js` | Declares `let a`, prints it, and repeats work with a loop while calling a function; this also introduces `process.platform` and function placement. |
| `03_JS_Verify_Setup.js` | Prints the operating system platform, CPU architecture, and installed Node.js version with `process.platform`, `process.arch`, and `process.version`. |
| `04_HotCode.js` | Defines a JavaScript function, calls it thousands of times in a loop, and prints the final result. |

### Chapter 2 — JavaScript Fundamentals

| Exercise | What it demonstrates |
|---|---|
| `05_JS_Basics.js` | Declares a `var` variable and prints its value. |
| `06_Identifier_Rules.js` | Shows valid identifiers, valid `$` and `_` characters, invalid starting digits and reserved words, case sensitivity, Unicode identifiers, and naming mistakes that JavaScript rejects. |
| `07_Identifier_Names_Part2.js` | Compares naming styles including lowercase, camelCase, PascalCase, snake_case, screaming snake case, Hungarian-style names, and invalid kebab-case. |
| `08_JS_Comments.js` | Demonstrates single-line comments, multiline comments, commented-out code, and VS Code comment shortcuts. |

### Chapter 3 — Identifiers and VS Code Shortcuts

This chapter contains reference documentation rather than JavaScript exercises:

- `VS_Code_Keyboardshortcut_mac.md` documents macOS shortcuts for editing, commenting, navigation, and VS Code operations.
- `VS_Code_Keyboardshortcut_windows.md` provides the equivalent Windows/Linux-oriented shortcut reference.

### Chapter 4 — Variables, Scope, and Hoisting

| Exercise | What it demonstrates |
|---|---|
| `09_var_let_const.js` | Compares declarations and shows a real-like browser variable in a loop. |
| `10_Functions.js` | Defines a function, calls it inside a loop, and prints repeated output. |
| `11_Var_Explained.js` | Shows that a `var` can be reassigned and printed inside and outside a function. |
| `12_let_variable_type.js` | Creates a mutable `let` variable and updates it to represent a retry attempt. |
| `13_const.js` | Demonstrates a `const` declaration and the reassignment error that occurs when trying to change it. |
| `14_Var_FunctionScoped.js` | Shows that `var` is function-scoped and can remain accessible outside a block inside the same function. |
| `15_let_BlockedScoped.js` | Shows that `let` is block-scoped and is unavailable outside the block where it was created. |
| `16_Hoisting.js` | Demonstrates `var` hoisting: the declaration is moved to the top but its value is not initialized until assignment. |
| `17_Hoisting_function.js` | Calls a function declared later in the file, demonstrating function declaration hoisting. |
| `18_let_Hoisting_TDZ.js` | Attempts to read `let` before declaration, demonstrating the Temporal Dead Zone and a `ReferenceError`. |
| `19_let_hoisting_TDZ_block.js` | Demonstrates block-level TDZ behavior when `let` is referenced before initialization. |
| `20_const_hoisting.js` | Shows that `const` is hoisted into a TDZ and must not be accessed before declaration and initialization. |

### Chapter 5 — Literals and Values

| Exercise | What it demonstrates |
|---|---|
| `22_Literal.js` | Uses string, boolean, and number literals and verifies their types with `typeof`. |
| `23_null_vs_undeifned.js` | Compares `undefined` (declared but not assigned) with `null` (an intentional empty value). |
| `24_Literal_all.js` | Demonstrates strings, numbers, booleans, `null`, `undefined`, objects, arrays, and `typeof`. |
| `25_Literal_Number_all.js` | Covers integers, decimals, scientific notation, hexadecimal, binary, octal, large values, special numbers, and numeric type output. |
| `26_String.js` | Compares single-quoted and double-quoted strings and inspects string types. |
| `27_template_literal.js` | Uses backticks, variable interpolation, and generated strings such as names and URLs. |
| `28_Backtick_single_double.js` | Compares `'...'`, `"..."`, and `` `...` `` while showing when template literals are useful. |

### Chapter 6 — JavaScript Operators

| Exercise | What it demonstrates |
|---|---|
| `29_AssignementOperator.js` | Uses assignment and compound assignment operators. |
| `30_Arithmetic_Operator.js` | Performs addition, subtraction, multiplication, division, and remainder calculations. |
| `31_modulus.js` | Uses `%` to find remainders, including examples useful for even/odd checks and repeated cycles. |
| `32_exponential_Operator.js` | Uses `**` for exponentiation and compares exponent syntax with older alternatives. |
| `33_IQ_Compound_Operators.js` | Predicts how compound assignment expressions change a variable. |
| `34_Comparision_Operators.js` | Shows loose and strict equality and inequality operators. |
| `35_Loose_Comparision.js` | Demonstrates `==` and `!=`, including JavaScript type coercion. |
| `36_Strict_Comparision.js` | Demonstrates `===` and `!==`, which compare both type and value. |
| `37_IQ_Loose_Strict.js` | Practices tricky loose and strict comparisons such as `0 == "0"`. |
| `38_Confusing_Comparision.js` | Highlights surprising comparisons involving empty strings, `null`, `undefined`, booleans, strings, and numbers. |
| `39_Logical_Operators.js` | Demonstrates `&&`, `||`, and `!`, plus truthy and falsy behavior. |
| `40_String_Operator.js` | Uses `+` to concatenate strings and variables. |
| `41_Ternary_Operator.js` | Uses `condition ? trueValue : falseValue` for voting, PASS/FAIL, URLs, and browser mode decisions. |
| `42_TypeOf_Operator.js` | Uses `typeof` to identify strings, numbers, booleans, objects, arrays, `null`, functions, and `undefined`. |
| `43_null_operator.js` | Examines `null` comparisons and the special loose-equality relationship with `undefined`. |
| `44_increament_decreament.js` | Compares prefix and postfix increment/decrement behavior. |
| `45_Post_increament.js` | Shows that postfix `++` returns the old value and updates the variable afterward. |
| `46_IQ_increament_OP.js` | Practices a mixed increment/decrement expression. |
| `47_Advanced_Increament_OP.js` | Solves expressions that combine pre-increment, post-increment, and arithmetic precedence. |

### Chapter 7 — If and Else

| Exercise | What it demonstrates |
|---|---|
| `48_if_else.js` | Uses a basic age condition to select one of two outputs. |
| `49_if_elseif_else.js` | Builds an if/else-if/else grade ladder. |
| `50_REAL_if_else.js` | Combines age, login status, and role decisions in realistic scenarios. |
| `51_API_If_Else.js` | Uses an HTTP status code to decide whether APIs are healthy. |
| `52_IO_IF_ELSE.js` | Defines truthy and falsy values through examples such as strings, numbers, arrays, objects, `null`, `0`, `NaN`, `undefined`, and `false`. |
| `53_if_else_real.js` | Checks login credentials and account lock status using compound conditions. |
| `54_IQ.js` and `55_IQ.js` | Review common conditional output and nested-structure interview questions. |
| `56_even_odd_nember.js` | Uses `% 2 === 0` to classify a number as even or odd. |
| `57_Grade_calculator.js` | Converts numeric marks into A, B, C, D, or fail-style grades. |
| `58_leap_year.js` | Implements leap-year rules: divisible by 4 and not 100, unless also divisible by 400. |

### Chapter 8 — Switch Case

| Exercise | What it demonstrates |
|---|---|
| `59_switch_case.js` | Matches a weekday against separate `case` values. |
| `60_NoBreak.js` | Demonstrates fall-through when a matching `case` does not contain `break`. |
| `61_default.js` | Uses `default` when no matching case exists. |
| `62_Real_Time_Example.js` | Maps an HTTP-style response code to a user-facing message. |
| `63_Switch_Group.js` | Groups browser names that should produce the same project output. |
| `64_IQ.js` | Uses strict switch matching in an interview-style fruit example. |
| `65_IQ2.js` | Uses `switch (true)` to match the first true ranged condition. |
| `66_IQ3.js` | Practices expected output and strict matching in a switch expression. |
| `67_IQ4.js` | Compares separate number `5` and string `"5"` cases to demonstrate strict matching. |

### Chapter 9 — User Input

| Exercise | What it demonstrates |
|---|---|
| `68_userInput.js` | Uses browser `prompt()`, converts the returned string with `Number()`, and prints whether the value is even or odd. |
| `69_NodeJs_readline.js` | Creates a Node.js `readline` interface, asks for terminal input asynchronously, converts it to a number, and closes the interface. |
| `70_promptsync.js` | Uses the `prompt-sync` package to read a value synchronously and classify it as even or odd. |

Run these examples with:

```bash
node chapter_09_UserInput.js/69_NodeJs_readline.js
npm install
node chapter_09_UserInput.js/70_promptsync.js
```

`68_userInput.js` is intended for a browser environment or an HTML page, because Node.js does not provide the browser `prompt()` function.

### Chapter 10 — Loops

| Exercise | What it demonstrates |
|---|---|
| `71_for_loop.js` | Prints `0` through `4` using loop initialization, a condition, and `i++`. |
| `72_for_loop_2.js` | Uses custom counter names to print values from `0` through `9` and `0` through `10`. |
| `73_IQ_for_loop.js` | Demonstrates that a `for` loop does nothing when its initial condition is false. |
| `74_for_loop_IQ2.js` | Demonstrates loop conditions, `if-else` inside a loop, and also contains an interview example with a missing loop condition that can run forever. |
| `75_For_IN_Of_Each.js` | Reserved for `for...in`, `for...of`, and `forEach()` examples; this file is currently empty. |
| `76_while_loop.js` | Uses `while` loops to count up from `0` and `1`, with counter updates inside the loop body. |
| `77_do_while.js` | Runs a `do...while` loop at least once and contrasts it with a loop whose initial condition is false. |
| `78_do_while_2.js` | Demonstrates a retry-style `do...while` loop and prints that retries are exhausted afterward. |
| `79_IQ.js` | Uses a countdown `while` loop that decrements from `5` to `1`. |
| `80_IQ2.js` | Demonstrates that `do...while` executes once even though the counter becomes negative and then fails the condition. |
| `81_IQ3.js` | Uses `continue` to skip iteration `1` while printing `0` and `2`. |
| `82_IQ4.js` | Compares a non-running `while` loop with a `do...while` loop that executes once, while also highlighting counter behavior that could prevent progress. |

### Chapter 11 — Arrays

| Exercise | What it demonstrates |
|---|---|
| `83_Arrays.js` | Creates arrays with literals, reads elements by index, shows out-of-range access returning `undefined`, and stores mixed types such as strings, numbers, booleans, and `null`. |
| `84_Arrays1.js` | Compares array creation approaches: literals, `new Array(n)`, `new Array(a, b, c)`, `Array.of()`, and `Array.from()` including mapping characters to numbers. |
| `85_Access_Array.js` | Reads elements by positive index, uses `at(-1)` through `at(-3)` for negative indexing, modifies existing elements, and appends with an out-of-range index. |
| `86_Arrays_Adding_Removing.js` | Demonstrates `push`, `pop`, `unshift`, and `shift` to add and remove elements at the end and beginning of an array. |
| `87_Add_Remove_part2.js` | Uses `splice()` to remove and insert elements, and adds multiple values with `push()`. |
| `88_RealTime_Example.js` | Applies add/remove methods to a browsers list and loops to find `Opera`. |
| `89_searching_IndexOf.js` | Searches with `indexOf`, `lastIndexOf`, `includes`, `find`, `findIndex`, `findLast`, and `findLastIndex`. |
| `90_Iterate.js` | Iterates with `for`, `for...of`, `for...in`, `forEach`, and `.entries()`. |
| `91_Transform_Array.js` | Transforms arrays with `map`, `filter`, `reduce`, and `flat`. |

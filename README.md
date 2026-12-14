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
| 01 | JavaScript Basics | ✅ Available |
| 02 | JavaScript Concepts | ✅ Available |
| 03 | Identifier Rules & VS Code Shortcuts | ✅ Available |
| 04 | Types of Variables | ✅ Available |
| 05 | Literals | ✅ Available |
| 06 | Operators | ✅ Available |
| 07 | If / Else | ✅ Available |
| 08 | Switch Case | ✅ Available |
| 09 | User Input | ✅ Available |
| 10 | For Loop | ✅ Available |
| 11+ | Arrays, objects, functions, and more | 🚧 Coming soon |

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
├── chapter_10_For_Loop/
├── Tasks/
│   ├── Task1_Chapter_06_Ternary_Operator/
│   ├── Task2/
│   └── Task3_If_Else/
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

### Chapter 10 — For Loop

Location: `chapter_10_For_Loop/`

Covers basic `for` loop syntax, loop counters, conditions, and increment expressions.

```bash
node chapter_10_For_Loop/71_for_loop.js
node chapter_10_For_Loop/72_for_loop_2.js
node chapter_10_For_Loop/73_IQ_for_loop.js
```

## Practice Tasks

Location: `Tasks/`

- Ternary operator exercises
- Increment and decrement exercises
- If/else scenarios such as bug severity, health reports, HTTP status categories, and login lockouts

```bash
node Tasks/Task1_Chapter_06_Ternary_Operator/Task1_Ternary_Operator.js
node Tasks/Task2/Task2_Chapter_06_increment_decreament.js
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

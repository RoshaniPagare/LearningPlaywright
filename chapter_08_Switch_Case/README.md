# Chapter 8 — Switch Case

A `switch` statement compares one value against multiple `case` values. It is useful for HTTP codes, weekdays, browser names, menus, and grouped statuses.

## Files

| Range | Purpose |
|---|---|
| `59_switch_case.js` – `61_default.js` | Basic cases, missing `break`, and default behavior. |
| `62_Real_Time_Example.js` – `63_Switch_Group.js` | HTTP and browser examples. |
| `64_IQ.js` – `67_IQ4.js` | Strict matching and interview questions. |

## Concepts covered

### Basic switch

```javascript
switch (day) {
    case "Monday":
        console.log("Sprint Planning");
        break;
    default:
        console.log("No matching day");
}
```

### Fall-through

If `break` is omitted, JavaScript continues executing later cases until it reaches a `break` or the end of the switch.

### Grouped cases

```javascript
switch (browser) {
    case "Chrome":
    case "Edge":
        console.log("Chromium Project!");
        break;
}
```

### Strict matching

Switch comparisons use strict equality. `case 5` does not match `"5"`.

## How to run

```bash
node chapter_08_Switch_Case/59_switch_case.js
node chapter_08_Switch_Case/60_NoBreak.js
node chapter_08_Switch_Case/62_Real_Time_Example.js
node chapter_08_Switch_Case/67_IQ4.js
```

## Takeaway

Add `break` unless fall-through is intentional, include a `default`, and remember that switch comparisons do not coerce types.

## Additional Links

- [MDN: switch](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/switch)

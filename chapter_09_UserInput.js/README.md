# Chapter 9: User Input

## Topics
- Reading browser input with `prompt()`
- Reading terminal input with Node.js `readline`
- Reading terminal input with `prompt-sync`
- Converting input strings to numbers
- Using input in `if-else` conditions

## Files
- `68_userInput.js` — browser-style `prompt()` example
- `69_NodeJs_readline.js` — built-in Node.js `readline` example
- `70_promptsync.js` — synchronous terminal input using `prompt-sync`

## Run the Examples

```bash
# Browser environment example
# Use this code in a browser console or an HTML page that loads the script.

# Node.js readline example
node chapter_09_UserInput.js/69_NodeJs_readline.js

# prompt-sync example
npm install
node chapter_09_UserInput.js/70_promptsync.js
```

## Key Reminder
Input entered in the terminal or browser is usually received as a string. Use `Number()`, `parseInt()`, or `parseFloat()` when a numeric value is required.

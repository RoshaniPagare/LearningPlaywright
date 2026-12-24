let scores = [45, 82, 91, 60, 73];

/*map takes each item in an array, applies your rule to it, and puts the results into
 a new array of the same size. The original array stays unchanged.*/

let grades = scores.map(s => s > 70 ? "Pass" : "Fail");
console.log(grades);

//filter :Returns the elements of an array that meet the condition specified in a callback function.

let passing = scores.filter(s => s > 70);
console.log(passing);

/*reduce accumulates all the elements of an array into one single value 
by repeatedly applying a rule.
It works like a running total:

1. Start with an initial value (the accumulator).
2. Apply your rule (add, multiply, etc.) to the accumulator and the first element.
3. The result becomes the new accumulator.
4. Repeat for every element, accumulating as you go.
5. At the end, you have one final accumulated value.

let total = [1, 2, 3, 4].reduce((accumulator, num) => accumulator + num, 0);
// accumulator is the running total, num is the current element, 0 is the start
Result: 10 — the accumulation of 1 + 2 + 3 + 4.

So: reduce accumulates many values into one.*/

let result = scores.reduce((x, y) => x + y, 0)
console.log(result);

/*flat() flattens nested arrays into a single, one-level array.
It takes arrays inside an array and "unwraps" them, 
combining all the elements into one flat list. */

let arr = [[1, 3], [2, 4], [5]];
let flatArray = arr.flat();
console.log(flatArray);

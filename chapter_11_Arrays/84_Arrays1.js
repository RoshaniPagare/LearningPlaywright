//Methods of creating array

//Array literal (preffered way)

let browsers = ["Chrome", "Firefox", "Safari"];
console.log(browsers);

//Array constructor 
let score = new Array(3);
let scores1 = new Array(1, 2, 3);
console.log(score);
console.log(scores1);
console.log(score[0]);

let statusCode = new Array(3);
statusCode[0] = 200;
statusCode[1] = 400;
statusCode[2] = 404;
console.log(statusCode);
console.log(statusCode[0]);

let numbers = Array.of(10, 20, 30, 40);
console.log(numbers);

let chars = Array.from("Hello");
console.log(chars);

let number = Array.from("123456789");
console.log(number);

let num = Array.from("123", Number);
console.log(num);
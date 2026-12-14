let num = prompt("Enter a number");
num = Number(num); // Convert the string returned by prompt into a number.

if (num % 2 === 0) {
    console.log(num + " is even");
}
else {
    console.log(num + " is odd");
}
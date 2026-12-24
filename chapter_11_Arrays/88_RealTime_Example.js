let browsers = ["Chrome", "Firefox", "Safari", "Opera", "Edge"];
console.log(browsers.length);
console.log(browsers);
browsers.pop();
console.log(browsers);

let removed = browsers.shift();

console.log("removed browser=" + removed);
console.log(browsers);

for (let i = 0; i < browsers.length; i++) {
    console.log(browsers[i]);
    if (browsers[i] === "Opera") {
        console.log("opera is removed from the selenium!");

    }
}

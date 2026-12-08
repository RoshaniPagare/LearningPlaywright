let value = "5";
console.log(typeof (value));
switch (value) {
    case 5:
        console.log("Number 5 is matched");
        break;

    case "5":
        console.log("String '5' is matched");
        break;

    default:
        console.log("no match found");
}



let status = 0;
console.log(typeof (status));

switch (status) {
    case false:
        console.log("false matched");
        break;

    case 0:
        console.log("number 0 is matched");
        break;
}
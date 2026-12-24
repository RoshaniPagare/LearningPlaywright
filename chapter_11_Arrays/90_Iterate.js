
//Iterate means to go through elements one by one
let tests = ["LogIn", "Checkout", "Search"];

for (let i = 0; i < tests.length; i++) {
    console.log(tests[i]);
}


//for...of is used to get the values of an iterable, such as arrays, strings, and maps.
//When to use: When you only need the values and don't need to manage indexes manually.
for (value of tests) {
    console.log(value);

}


tests.forEach((value, index) => {
    console.log(value, index); //prints index and value
});

let students = ["Roshani", "Dhanshree", "Ankita", "Yukta"];
for (let student in students) {
    console.log(student + "=>", students[student]); //prints index
}



let fruits = ["cherry", "apple", "banana"];
for (let fruit in fruits) {
    console.log(fruit + ":-", fruits[fruit]);
}


for (let [index, value] of tests.entries()) {
    console.log(index, value);
}


//for loop
let arr1 = [200, 404, 401]
for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] == 200) {
        console.log(arr1[i] + ": HttpStatus = OK");
    }
    else if (arr1[i] == 404) {
        console.log(arr1[i] + ": HttpStatus = Not Found");
    }
    else {
        console.log(arr1[i] + ": HttpStatus = Unauthorised");

    }
}

//for of

for (Httpcode of arr1) {
    console.log(Httpcode);
}

//for in
for (Httpcode1 in arr1) {
    console.log(Httpcode1 + "=>" + arr1[Httpcode1]);
}

//forEach

arr1.forEach((index, value) => {
    console.log(index, value);

});

//for of with .entries()
for (let [index, value] of arr1.entries()) {
    console.log(index, value);
}


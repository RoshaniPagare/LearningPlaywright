let arr = [1, 2, 3];
console.log(arr);

//push the element at the end
//Appends new elements to the end of an array, and returns the new length of the array.

arr.push(4);
arr.push(5, 6);
console.log(arr);

//Removes the last element from an array and returns it. 
// If the array is empty, undefined is returned and the array is not modified.

arr.pop();
console.log(arr);


//Inserts new elements at the start of an array, and returns the new length of the array.

arr.unshift(0);
arr.unshift(-1);
console.log(arr);


//Removes the first element from an array and returns it. 
// If the array is empty, undefined is returned and the array is not modified.
arr.shift();
console.log(arr);


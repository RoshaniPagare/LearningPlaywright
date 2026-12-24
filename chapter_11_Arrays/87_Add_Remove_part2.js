let arr = [1, 2, 3];
arr.push(4, 5, 6);
console.log(arr);

//syntax: 
// splice(start, deleteCount, ItemstoAdd
/* Removes elements from an array and, if necessary, inserts new elements 
in their place, returning the deleted elements.*/

//@param start — The zero-based location in the array from which to start removing elements.

/*@param deleteCount
The number of elements to remove. it will remove all elements from the start paramater location to end of the array. 
If value of this argument is either a negative number, zero, undefined, or a type that cannot be converted to an integer, 
the function will evaluate the argument as zero and not remove any elements.*/


arr.splice(3, 2);
console.log(arr);

arr.splice(2, 1, 10);
console.log(arr);

arr.splice(1, 1, 200);
console.log(arr);

arr.splice(0, 1, 100);
arr.splice(2, 1, 300);
arr.splice(3, 1, 400);
console.log(arr);

arr.splice(4, 0, 500);
console.log(arr);

arr.splice(0, 5, 10, 20, 30, 40);
console.log(arr);



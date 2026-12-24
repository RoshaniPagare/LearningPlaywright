let results = ['pass', 'fail', 'error', 'pass', 'fail'];
/*indexOf():- (searches from begining)
syntax= indexOf(searchElement: string, fromIndex?: number | undefined): number
Returns the index of the first occurrence of a value in an array, 
or -1 if it is not present.

@param searchElement — The value to locate in the array.

@param fromIndex — The array index at which to begin the search. 
If fromIndex is omitted, the search starts at index 0.*/


console.log(results.indexOf("pass"));
console.log(results.indexOf("error", 4));
console.log(results.indexOf("error", 2));
console.log(results.indexOf("fail", 3));
/*=================================================================================*/

//lastIndexOf:- ((searches from the end)

// syntax: lastIndexOf(searchElement: string, fromIndex?: number | undefined): number
//Returns the index of the last occurrence of a specified value in an array, or -1 if it is not present.

//@param searchElement — The value to locate in the array.

//@param fromIndex — The array index at which to begin searching backward.
//  If fromIndex is omitted, the search starts at the last index in the array.*/

console.log(results.lastIndexOf("pass"));
console.log(results.lastIndexOf("error", 4));

/*=================================================================================*/

//includes:-(if element present it returns true else false)

//includes(searchElement: string, fromIndex?: number | undefined): boolean
//Determines whether an array includes a certain element, returning true or false as appropriate.

//@param searchElement — The element to search for.

//@param fromIndex — The position in this array at which to begin searching for searchElement.
console.log(results.includes("error"));
console.log(results.includes("skip"));

/*=================================================================================*/

//.find() :- It is an array method used to find the first element that matches a given condition.
//Returns only the first matching element.
let nums = [10, 20, 30, 40, 50];
let result = nums.find(n => n > 30);
console.log(result);

let result2 = nums.find(n => n < 10);
console.log(result2); //it will return undefined bcoz that value is not present

/* .findIndex() is an array method used to find the index (position) of the first element
 that matches a given condition.
 If no element satisfies the condition, findIndex() returns -1.*/

let result3 = nums.findIndex(n => n < 10);
console.log(result3);// -1 bcoz n<10 value is not present


let Indexresult = nums.findIndex(n => n > 30);
console.log(Indexresult);

/* findLast() returns the last element that matches a given condition.
It will search the array from right to left (last element to first element).
*/
let array1 = [11, 22, 33, 55, 9];
console.log(array1.findLast(x => x > 25));
console.log(array1.findLast(x => x < 25));
console.log(array1.findLast(x => x < 5)); //undefined

/* 
findLastIndex() returns the index of the last element that matches a given condition. */

console.log(array1.findLastIndex(x => x > 50));
console.log(array1.findLastIndex(x => x < 30));
console.log(array1.findLastIndex(x => x < 5)); //-1
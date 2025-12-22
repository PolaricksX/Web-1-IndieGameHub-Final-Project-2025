const myArray = [5, 3, 8, 2, 4];

//Recap
myArray.push(42); //to the top of the stack
myArray.push(90, 7); //push many things
myArray.pop(); //remove the top
console.log(myArray.length); //length
myArray.forEach((item) => console.log(`wow so cool ${item}`));

//Reverse an array
myArray.reverse(); //modify OG array
console.log(myArray);

//Sorting Words
const vegetables = ["potatoes", "asparagus", "spinach", "spiritually basil"];
vegetables.sort();
console.log(vegetables);

//Sorting Numbers
const numbers = [12, 5, 42, 300, 1, 4001];
numbers.sort(numbers);
console.log(numbers);

//Sorting Garbage (dw bout it)
const trash = [12, "z", 5, 4001, true, [], "beans"];
trash.sort();
console.log(trash);

//Sorting Numbers correctly this time lol
numbers.sort((a, b) => a - b); //sorting ascending order
console.log(numbers);
numbers.sort((a, b) => b - a); //sorting descending order
console.log(numbers);

//Mapping
const coolNumbers = [1, 2, 3, 4, 5];
const mappedNumbers = coolNumbers.map((num) => num + 1); //create a new array
console.log(mappedNumbers); //[2, 3, 4, 5, 6]

//Filtering
const filteredNumbers = coolNumbers.filter((num) => num > 2); //create new array
console.log(filteredNumbers); //[3, 4]

//Reducing
const nums = [1, 2, 3, 4, 5];
const result = nums.reduce((total, num) => total + num, 0); //total = 0 to start,
console.log("The result is: ", result);

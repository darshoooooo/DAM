//console.log("Hello, World!");


//📝📝📝📝📝
// var a = 0;
// var b = 20;
// if (a > b) {
//     console.log("a is greater than b");
// }
// else if (b > a) {
//     console.log("b is greater than a");
// }
// else {
//     console.log("a is equal to b");
// }
// console.log("This line will always execute.");

// var a = 10;
// var b = 20;
// var c = 15;
// //which is greater between a b c
// if (a >= b && a >= c) {
//     console.log("a is the greatest");
// }   
// else if (b >= a && b >= c) {
//     console.log("b is the greatest");
// }
// else {
//     console.log("c is the greatest");
// }


// var a = 5;
// var b = 10;
// var c = 15;
// 

// let days =prompt("Enter a number:");
// switch (days) {
//     case '1':
//         console.log("Monday");
//         break;
//     case '2':
//         console.log("Tuesday");
//         break;
//     case '3':
//         console.log("Wednesday");
//         break;
//     case '4':
//         console.log("Thursday");
//         break;
//     case '5':
//         console.log("Friday");
//         break;
//     case '6':
//         console.log("Saturday");
//         break;
//     case '7':
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid input");
//         break;
// }


//📝📝📝📝📝
// var a=1;
// while(a<=10){
//     console.log(a);
//     a++;
// }

// var a=1;
// do{
//     console.log(a);
//     a++;
// }while(a<=5);



// for(var i=1;i<=10;i++){
//     console.log(i);
// }

//⚡⚡⚡⚡
//class attendance analyzer where 0 means absent and 1 means present
// var attendance = [1, 0, 1, 1, 0, 1, 1, 1, 0, 1];
// var presentDays = 0;
// for (var i = 0; i < attendance.length; i++) {
//     if (attendance[i] === 1) {
//         presentDays++;
//     }
// }
// console.log("Total present days: " + presentDays);


//⚡⚡⚡⚡⚡
// //atm cash withdrawl simulation with while loop
// var balance = 1000;
// var withdrawAmount = 300;

// while (withdrawAmount <= balance) {
//     balance -= withdrawAmount;
//     console.log("Withdrawal successful. New balance: " + balance);
//     break;
// }
// if (withdrawAmount > balance) {
//     console.log("Insufficient balance.");
// }

//⚡⚡⚡⚡⚡
// //password retry system with do-while loop max 3 attempts
// var correctPassword = "predefined";
// var attempts = 0;
// var maxAttempts = 3;
// var userPassword;
// do {
//     userPassword = prompt("Enter your password:");
//     attempts++;
//     if (userPassword === correctPassword) {
//         console.log("Access granted.");
//         break;
//     }
//     else {
//         console.log("Incorrect password. Try again.");
//     }
// } while (attempts < maxAttempts);
// if (attempts === maxAttempts) {
//     console.log("Maximum attempts reached. Access denied.");
// }



//⚡⚡⚡⚡⚡
// //monthly expense tracker using for loop
// var monthlyExpenses = [250, 300, 150, 400, 500];
// var totalExpense = 0;
// for (var i = 0; i < monthlyExpenses.length; i++) {
//     totalExpense += monthlyExpenses[i];
// }
// console.log("Total monthly expense: " + totalExpense);



//📝📝📝📝📝
// const student ={
//     firstName:"John",//but without quotes also works
//     lastName:"Doe",
//     "age":20, //in double codes we give space
//     grade:"A",
//     address:{
//         street:"123 Main St",
//         city:"New York",
//         zip:"10001",
//         contact:{
//             email:"john.doe@example.com",
//             phone:"123-456-7890"
//         }
//     },
//     marks:[85,90,78,92],
//     sum:function(){
//         console.log("EBBRBVBBB");
// }
// }

//📝📝📝📝📝
// const anil={
//     firstName:"John",//but without quotes also works
//     lastName:"Doe",
//     "age":20, //in double codes we give space
//     grade:"A"
// }
//📝📝📝📝📝
// console.log(student === anil); //false because they are different objects in memory
// console.log(student);
// console.log(student["firstName"]);
//📝📝📝📝📝
// console.log(student.marks);
// console.log(student.marks[2]);
// console.log(student.sum());
// student.sum();

//📝📝📝📝📝
// var a="age"
// console.log(student[a]);

//  for (key in student) {
// //     //console.log(key);
//      console.log(`${key}: ${student[key]}`);
//  }












//⚡⚡⚡⚡⚡
//stock counter
// const   inventory = {
//     apple: 100,
//     orange: 80,
//     banana: 150
// };
// var appleStock = prompt("Enter the number of apples to sell:");
// var orangeStock = prompt("Enter the number of oranges to sell:");
// var bananaStock = prompt("Enter the number of bananas to sell:");
// if (appleStock <= inventory.apple) {
//     inventory.apple -= appleStock;
//     console.log("Apple stock updated. Remaining: " + inventory.apple);
// }
// else {
//     console.log("Insufficient apple stock.");
// }
// if (orangeStock <= inventory.orange) {
//     inventory.orange -= orangeStock;
//     console.log("Orange stock updated. Remaining: " + inventory.orange);
// }
// else {
//     console.log("Insufficient orange stock.");
// }
// if (bananaStock <= inventory.banana) {
//     inventory.banana -= bananaStock;
//     console.log("Banana stock updated. Remaining: " + inventory.banana);
// }
// else {
//     console.log("Insufficient banana stock.");
// }



//number guessing game between 1 to 50 using do-while loop and counter for attempts
// var randomNumber = prompt("Enter a number between 1 to 50:");
// var correctNumber = 25;
// var attempts = 0;
// do {
//     var userGuess = parseInt(prompt("Guess a number between 1 to 50:"));
//     attempts++;
//     if (userGuess < correctNumber) {
//         console.log("Too low! Try again.");
//     }
//     else if (userGuess > correctNumber) {
//         console.log("Too high! Try again.");
//     }
//     else {
//         console.log("Congratulations! You guessed the number.");
//         break;
//     }
// } while (true);





//what is function/
// function functionName(parameters) {
//     //function body
//     //code to be executed
// }
// //function call
// functionName(arguments);


//function to add two numbers
// function add(a, b) {
//     return a + b;
// }
// var sum = add(5, 10);
// console.log("The sum is: " + sum);


// function add(a, b) {
//     return a + b;
// }
// var sum = add;
// console.log(sum(5, 10));



// var sum = function (a, b) {
//     return a + b;
// }
// console.log(sum(5, 10));

// sum(5, 10);
// function sum(a, b) {
//       console.log(a + b);
// }

//why the above code works because of hoisting in JavaScript where function 
// declarations are hoisted to the top of their scope, 
// allowing them to be called before they are defined in the code.



// function sum(a, b) {
//     console .log(a - b);
// }

// sum (10, 5);

//why above code works because of hoisting in JavaScript where function 
// declarations are hoisted to the top of their scope, 
// allowing them to be called before they are defined in the code.




// var sum= (a, b) => {
//     return a + b;
// }
// console.log(sum(5, 10));


// var sum = (a, b) => a + b;
// console.log(sum(5, 10));


// var square = x => x * x;
// console.log(square(5));



//imediately invoked fuction expression
//self invoking function

// (
//     function(){
//         console.log("a+b")
//     }
//
// fu )(2,3)


// for(let i=0;i<10,i++;){
//     console.log(i)
// }

// var a=(
//     function(a,b){
//         return a+b;
//     }
// )(2,3)

// console.log(a)

//💀💀💀💀💀💀💀
//call back
// function sum(a,b){
//     return a+b;
// }

// function diff(a,b){
//     return a-b;
// }
// function mul(a,b){
//     return a&b;
// }

// function arithmetioperation(a,b,operations){
//     return operations(a,b);
// }

// console.log(arithmetioperation(5,6,diff));




// //💀💀💀💀💀
// function counter(){
//     let count=0;
//     function increaseCount(){
//         count ++
//         return count;

//     }
//     return increaseCount;
// }

// var a=counter();
// console.log(a())
//  console.log(a())
//  console.log(a())




// const numbers = [1, 5, 8, 12, 13, 17, 20];

// // 1. Filter odd numbers
// const oddNumbers = numbers.filter(num => num % 2 !== 0);

// function calculateAndFormatAverage(oddNumbers) {
//   if (oddNumbers.length === 0) {
//     return "0.00"; // Handle empty array case to avoid division by zero
//   }

//   let sum = 0;
//   for (let i = 0; i < oddNumbers.length; i++) {
//     sum += oddNumbers[i];
//   }

//   const average = sum / oddNumbers.length;
//   // Use toFixed() on the average number
//   const formattedAverage = average.toFixed(2); 
//   console.log("Average of odd numbers: " + formattedAverage);
//   return formattedAverage;

// }



// function chunkArray(arr, size) {
//   const chunked = [];
  
//   for (let i = 0; i < arr.length; i += size) {
    
//     chunked.push(arr.slice(i, i + size));
//   }
  
//   return chunked;
// }

// const input = [1, 2, 3, 4, 5, 6, 7, 8];
// const n = 3;
// console.log(chunkArray(input, n)); 




// function moveZeros(nums) {
//   let lastNonZeroFoundAt = 0;

  
//   for (let i = 0; i < nums.length; i++) {
//     if (nums[i] !== 0) {
//       nums[lastNonZeroFoundAt] = nums[i];
//       lastNonZeroFoundAt++;
//     }
//   }

  
//   for (let i = lastNonZeroFoundAt; i < nums.length; i++) {
//     nums[i] = 0;
//   }

//   return nums;
// }


// console.log(moveZeros([0, 1, 0, 3, 12])); 






// function findCommoners(arr1, arr2) {
  
//   const set1 = new Set(arr1);
  
 
//   return arr2.filter(item => set1.has(item));
// }


// const arrayA = [1, 2, 3];
// const arrayB = [2, 3, 4];

// console.log(findCommoners(arrayA, arrayB)); 

// var a = 10;
// var b = 20;

// [a, b] = [b, a];

// console.log(a, b);



//question
const studentMarks = [15, 18, 45, 50, 38, 42];

const [internal1, internal2, ...externalMarks] = studentMarks;

const totalExternalMarks = externalMarks.reduce((sum, mark) => sum + mark, 0);

console.log(`Internal Marks: ${internal1}, ${internal2}`);
console.log(`External Marks Array:`, externalMarks);
console.log(`Total External Marks: ${totalExternalMarks}`);



const employee = {
    id: 101,
    name: "Sarah Jenkins",
    salary: 75000,
    department: "Engineering",
    location: "Remote"
};

const { name, salary, department: dept } = employee;

console.log(`Employee Name: ${name}`);
console.log(`Annual Salary: $${salary}`);
console.log(`Department (dept): ${dept}`);

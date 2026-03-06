//let full_name;
//full_name = "Renuka";
//full_name="bhagyaSri";
//console.log(full_name);
//var last_name;
//last_name = "J";
//last_name = "R";
//console.log(last_name);
//const profession = "webdeveloper";
//profession = "software developer";
//console.log(profession);

// DATA TYPES IN JAVASCRIPT
//1.primitive : string,number,boolean,null,undefined,symbol
//2.non-primitive : object,array,function
let person;
console.log(person); //undefined
let persons = null;
console.log(persons); //null
//string
let name = "Renuka";
console.log(name);
//number
let age = 25;
console.log(age);
//boolean
let isStudent = true;
console.log(isStudent);
//symbol
let sym1 = Symbol("sym1");
let sym2 = Symbol("sym1");
console.log(sym1 === sym2); //false
//arithematic operators : +,-,*,/,%,**
//assignment operators : =,+=,-=,*=,/=
//comparison operators : ==,===,!=,!==,>,<,>=,<=
//logical operators : &&,||,!
let num1 = 10;
let num2 = 5;
console.log(num1 + num2); //15

//comparison operators
console.log(num1 > num2); //true
console.log(num1 == num2); //false
//assignment operators
num1 += 5;
console.log(num1); //15

//conditional statements
let score = 85;
if (score >= 90) {
  console.log("Grade: A - index.js:51");
} else if (score >= 80) {
  console.log("Grade: B - index.js:53");
} else if (score >= 70) {
  console.log("Grade: C - index.js:55");
} else if (score >= 60) {
  console.log("Grade: D - index.js:57");
} else {
  console.log("Grade: F - index.js:59");
}

//ternary operator : condition ? expression1 : expression2
let result = score >= 60 ? "Pass" : "Fail";
console.log(result); //Pass

//Function : a block of code designed to perform a particular task
function greet(name) {
  //function creation
  console.log("hlo kavya - index.js:69");
}
greet(); //func call
//function expression
let callfirstname = function () {
  console.log("mini - index.js:74");
};
callfirstname(); //func call
//arrow function : a shorter syntax for writing functions
let calllastname = () => {
  console.log("kavya - index.js:79");
};
calllastname(); //func call
//parmeters and arguments : parameters are the names listed in the function definition, while arguments are the real values passed to the function when it is called.
function add(a, b) {
  //parameters
  console.log(a + b);
}
add(5, 10); //arguments

//arrays : a data structure that can hold multiple values
let fruits = ["apple", "banana", "orange"];
console.log(fruits[0]); //apple
//arr[0] = "grape"; // to change the value of an array element
//console.log(fruits[0]); //grape

//methods : method is a function which is executed in an object
//push() : adds a new element to the end of an array
//pop() : removes the last element from an array
let arr2 = [1, 2, 3];
arr2.push(4);
console.log(arr2); //[1, 2, 3, 4]
arr2.pop();
console.log(arr2); //[1, 2, 3]
arr2.slice(1, 4); //returns a new array containing the elements from index 1 to index 3 (4 is not included)
console.log(arr2); //[1, 2, 3]
let newarr2 = arr2.slice(1, 4);
console.log(newarr2); //[2, 3]

// map method : it is ntg but a looping funcn
arr2.map(() => {}); // we call inside map is a acallback function

arr2.map((eachData, index) => {});
arr2.map((ele, index) => {
  console.log(ele, index);
});
arr2.map((ele, index) => {
  //console.log(ele);
  ele * 2;
});
console.log(arr2); //[1, 2, 3]
//let newarr2 = arr2.map((ele, index) => {
//console.log(ele);
//return ele * 2;
//});
//console.log(newarr2);
//let newarr2 = arr2.map((ele, index) => {
//return ele / 2;
//});
//console.log(newarr2); //[0.5, 1, 1.5]

arr2.filter((ele, index) => {
  return ele > 5;
});
console.log(arr2); //[1, 2, 3]
//find : finding the element in an array
//let number2 = [1, 2, 3, 4, 5];
//let arr3 = [0, 1, 2, 3, 4, 5];
//let number2 = arr3.find((index, ele) => {
//return ele === 3;
//});
//console.log(number2);

let laptopObj = {
  name: "kavya",
  age: 25,
  cost: 50000,
  execution: () => {
    console.log("Obj is executed - index.js:147");
  },
};
console.log(laptopObj.name); //kavya
console.log(laptopObj["age - index.js:151"]); //25
console.log(laptopObj["cost - index.js:152"]); //50000
laptopObj.execution(); //Obj is executed

let arr4 = [1, 2, 3, 4, 5];
console.log(arr4.length);

for (let eachkey in laptopObj) {
  console.log(eachkey); //name,age,cost,execution
  console.log(laptopObj[eachkey]); //kavya,25,50000,function //[] notation
}

let arr5 = [1, 2, 3, 4, 5];
arr5.forEach((eachEle) => {
  console.log(eachEle); //1,2,3,4,5
});

let [firstvalue, secondvalue] = arr5;
console.log(firstvalue); //1
console.log(secondvalue); //2

//let [core] = laptopObj;

//template literals : it is a way to embed expressions in a string
let num3 = 1;
let num4 = 2;
console.log(`The sum of num3 and num4 is ${num3 + num4} - index.js:177`);

function sum(...nums) {
  console.log(nums); // [1, 2, 3, 4, 5]
}
sum(1, 5);

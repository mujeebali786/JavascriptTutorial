// 1. Ways to print javascript  
// document.write("this is para");
// console.log("hellow world");
// alert("alert me");



// .3 Javascript variables
// what are variable? - container to store data values
// var number1 = 22;
// var number2 = 22;
// console.log(number1+number2);

// datatype in javascript
// Number
// var num1 = 12;
// var num2 = 22.4;
// console.log(num1 + num2);

// string
// var str1 = "this is string";
// var str2 = 'this is also string';
// console.log(str1 + " " + str2 +1 +1);

// objects
// var marks = {
//     ravi: 33,
//     shibum: 44,
//     harry: 99.99,
// }

// console.log(marks);

// Booleans
// var a = true;
// var b = false
// console.log(a,b);

// var und = undefined;
// var und;
// console.log(und);

// var n = null;
// console.log(n);

/*
At a very high level, there are two types of data types
 in javascript
 1. primitive data types: undefined, null, number, string, boolean, symbol 
 2. Reference data types: arrays and object
 */

// var arr = [1, 2, "bablu", 4, 5];
//  console.log(arr)

// Operators in javascript
// Arithmetic operators
// var a = 100;
// var b = 10;
// console.log("The value of a + b is", a+b);
// console.log("The value of a - b is", a-b);
// console.log("The value of a * b is", a*b);
// // console.log("The value of a / b is", a/b);

// Assignment operator
// var c = b;
// c += 2;
// c -= 2; // c = c - 2;
// c *= 2;
// c /= 2;
// console.log(c);

// Comparison 0perator
// var x = 34;
// var y = 44;
// console.log(x == y);
// console.log(x >= y);
// console.log(x <= y);
// console.log(x > y);
// console.log(x < y);

// logical operator
// and operator

// console.log(true && true)
// console.log(true && false)
// console.log(false && true)
// console.log(false && false)

// or operator

// console.log(true || true)
// console.log(true || false)
// console.log(false || true)
// console.log(false || false)

// logical not
// console.log(!true);
// console.log(!false);

// Function in javascript

// function avg(a, b){
//     return(a + b)/2;
// }

// c1 = avg (4, 6);
// c2 = avg (14,16);
// console.log(c1, c2);

// function avg(a, b){
//     c = (a + b)/2;
//     return c;
// }

// c1 = avg (4, 6);
// c2 = avg (14,16);
// console.log(c1, c2);

// Conditionals in javascript

//     var age = 41;
//     // single if statement
//     if(age > 18){
//         console.log('you can drink rasna water');
//     }
//     // if - else statement
//     // if(age < 8){
//     //     console.log("you are not a kid");
//     // }
//     // else{
//     //     {
//     //         console.log("you are a kid");
//     //     }
//     // }
//     age = 25;
//     // if else ladder
//     if(age > 32){
//         console.log("you are not kid");
//     }
//     else if(age > 26){
//         console.log("bacche nahi rahe");
//     }
//     else if(age > 22){
//         console.log("yes bacche nahi rahe");
//     }
//     else if(age > 18){
//         console.log("18 bacche nahi rahe");
//     }
//     else{
//         console.log('bacche rahe');
//     }
//    console.log("End of ladder")

// var arr = [1, 2, 3, 4, 5, 6, 7];
// console.log(arr)
// for(var i=0;i<arr.length;i++){
//     if(i==2)
//         // break;
//     continue;
//     console.log(arr[i]) 
// }

// arr.forEach(function (element) {
//     console.log(element);
// })
// const ac = 0;
// ac++;
// ac = ac +1;
// let j = 0;
// // while(j<arr.length){
// //     console.log(arr[j]);
// //     j++;
// // }
// do{
//     console.log(arr[j]);
//     j++;
// }while(j < arr.length);

// let myArr = ["fan", "camera", 34, null, true];
// Array methods
// console.log(myArr.length);
// myArr.pop();
// myArr.push("harry")
// myArr.shift()
// const newLen = myArr.unshift("harry")
// console.log(newLen)
// myArr.toString()
// myArr.sort()
// console.log(myArr);

// String Methods in javascript
// let MyLovelyString = "harry is a good boy good good"
// console.log(MyLovelyString.length)
// console.log(MyLovelyString.indexOf("good"))
// console.log(MyLovelyString.lastIndexOf("good"))

// console.log(MyLovelyString.slice(1,4))
// d = MyLovelyString.replace("harry","rohan");
// d = d.replace("good","bad");
// console.log(d, MyLovelyString)

// let myDate = new Date();
// console.log(myDate);
// console.log(myDate.getTime());
// console.log(myDate.getDay());
// console.log(myDate.getFullYear());
// console.log(myDate.getMinutes());
// console.log(myDate.getHours());

// Dom manipulation
// let elem = document.getElementById('click');
// console.log(elem)

// let elemclass = document.getElementsByClassName('container');
// console.log(elemclass);
// elemclass[0].style.background = "yellow"
// elemclass[0].classList.add("bg-primary")
// elemclass[0].classList.add("text-sucess")
// console.log(elemclass[0].innerHTML)
// console.log(elemclass[0].innerText)

// console.log(elemclass[0].innerHTML);
// console.log(elemclass[0].innerText);

// tn = document.getElementsByTagName('div')
// console.log(tn)
// createdElement = document.createElement('p');
// createdElement.innerText = "this is a created para";
// tn[0].appendChild(createdElement);
// createdElement2 = document.createElement('b');
// createdElement2.innerText = "this is a created bold";
// tn[0].replaceChild(createdElement2,createdElement);
// // removeChild(Element); ---> removes an element

// // Selecting using Query
// sel = document.querySelector('.container')
// console.log(sel)
// sel = document.querySelectorAll('.container')
// console.log(sel)

// function clicked(){
//     console.log('the button was clicked')
// }
// window.onload = function(){
//     console.log('the document was loaded')
// }
// Events in javascript 
// firstcontainer.addEventListener('click', function(){
//     document.querySelectorAll('.container')[1].innerHTML = "<b>  we have clicked </b>"
//     console.log('click on container')
// })
// firstcontainer.addEventListener('mouseover', function(){
//     console.log('mouse on container')
// })
// firstcontainer.addEventListener('mouseout', function(){
//     console.log('mouse out container')
// })

// let prevHTML = document.querySelectorAll('.container')[1].innerHTML;
// firstcontainer.addEventListener('mouseup', function(){
// document.querySelectorAll('.container')[1].innerHTML = "<b>  we have clicked </b>"
//     console.log('mouse up when click on container')
// })
// firstcontainer.addEventListener('mousedown', function(){
// document.querySelectorAll('.container')[1].innerHTML = "<b>  we have clicked </b>"
//     console.log('mouse down when click on container')
// })
// Arrow function
// function summ(a,b){
//     return a+b;
// }
// summ = (a,b)=>{
//     return a+b;
// }
// logkaro = ()=>{
//     document.querySelectorAll('.container')[1].innerHTML = "<b>Set interval fired</b>"
//     console.log("i am your log")
// }

// SetTimeout and setinterval
// setTimeout(logkaro,5000)
// clr = setInterval(logkaro,2000)
// use clearInterval(clr)/clearTimeout(clr) to cansel setInterval/setTimeout

// javascript localStorage
// localStorage.setItem('name','harry');
// console.log(localStorage);
// localStorage.getItem('name');
// console.log(localStorage);
// localStorage.removeItem('name');
// console.log(localStorage);
// localStorage.clear();
// console.log(localStorage);

// JSON
// obj = {name:"harry",length:1,a:{this:'tha"t'}}
// jso = JSON.stringify(obj);
// console.log(typeof jso);
// console.log(jso)
// prased = JSON.parse(`{"name":"harry","length":1,"a":{"this":"that"}}`)
// console.log(prased)

// Template literals - backticks
// a = 34;
// console.log(`this is my ${a}`)

// calculates # of weeks in a year, rounds down to nearest integer
// const weeksInYear = Math.floor(365/7);

// calcuates the number of days left over after 365 is divded by 7
// const daysLeftOver = 365 % 7 ;

// console.log("A year has " + weeksInYear + " weeks and " + daysLeftOver + " days");
// const isTaskCompleted = false;
// if (isTaskCompleted) {
//   console.log('Task completed');
// } else {
//   console.log('Task incomplete');
// }
// let food = 'salad';

// switch (food) {
//   case 'oyster':
//     console.log('The taste of the sea ');
//     break;
//   case 'pizza':
//     console.log('A delicious pie 🍕');
//     break;
//   default:
//     console.log('Enjoy your meal 🦪');
// }

// Prints: Enjoy your meal

// const isMailSent = true;

// if (isMailSent) {
//   console.log('Mail sent to recipient');
// }
// const size = 100;

// if (size > 100) {
//   console.log('Big');
// } else if (size > 20) {
//   console.log('Medium');
// } else if (size > 4) {
//   console.log('Small');
// } else {
//   console.log('Tiny');
// }
// Print: Small

// Arrow function with two parameters 
// const sum = (firstParam, secondParam) => { 
//     return firstParam + secondParam; 
//   }; 
//   console.log(sum(2,5)); // Prints: 7 

//   // Arrow function with no parameters 
//   const printHello = () => { 
//     console.log('hello'); 
//   }; 
//   printHello(); // Prints: hello

//   // Arrow functions with a single parameter 
//   const checkWeight = weight => { 
//     console.log(`Baggage weight : ${weight} kilograms.`); 
//   }; 
//   checkWeight(25); // Prints: Baggage weight : 25 kilograms.


//   // Concise arrow functions
//   const multiply = (a, b) => a * b; 
//   console.log(multiply(2, 30)); // Prints: 60 
// const numbers = [1, 2, 3, 4];
// console.log(numbers.length) // 4    
// Adding a single element:
// const cart = ['apple', 'orange'];
// cart.push('pear'); 
// console.log(cart)

// Adding multiple elements:
// const numbers = [1, 2];
// numbers.push(3, 4, 5);
// console.log(numbers)
// const ingredients = ['eggs', 'flour', 'chocolate'];

// const poppedIngredient = ingredients.pop(); // 'chocolate'
// console.log(ingredients); // ['eggs', 'flour']

// const names = ['Alice', 'Bob'];

// names.push('Carl');
// console.log(names)
// ['Alice', 'Bob', 'Carl']

// const nams = ['Alice', 'Bob'];

// names.pop('Carl');
// console.log(nams)
// ['Alice', 'Bob']

// An array containing numbers
// const numberArray = [0, 1, 2, 3];
// console.log(numberArray)
// An array containing different data types
// const mixedArray = [1, 'chicken', false];
// console.log(mixedArray)

// document.write("Hello World!");


// copy elements starting from the second-to-last index
// console.log([1, 2, 3, 4, 5].copyWithin(-2));

// // copy to index 0 all elements index 3 to the end
// console.log([1, 2, 3, 4, 5].copyWithin(0, 3));

// // copy to index 0 the element at index 2
// console.log([1, 2, 3, 4, 5].copyWithin(0, 2, 3));

// // copy to second-to-last index elements starting from index 2 until end of array
// console.log([1, 2, 3, 4, 5].copyWithin(-2, -3, -1));

// const words = ['apple', 'banana', 'cherry', 'date'];
// const allLongWords = words.every((word) => word.length > 3);

// console.log(allLongWords);
// const flowers = ['peony', 'daffodil', 'marigold'];

// function addFlower(arr) {
//   arr.push('lily');
// }

// addFlower(flowers);

// console.log(flowers); // Output: ['peony', 'daffodil', 'marigold', 'lily']


// const fruits = ["banana","Orange","Apple","Mango"];
// let flen = fruits.length;

// let text = "<ul>";
// for (let i = 0; i < flen; i++){
//   text += "<li>" + fruits[i] + "</li>";
// }
// text += "</ul>";
// document.getElementById("demo").innerHTML = text;

// const color = ["blue","pink","red","purple"];
// let Clrlen = color.length;

// let list = "<ul>";
// for (let i = 0; i < Clrlen; i++){
//   list += "<li>" + color[i] + "</li>"
// }
// list += "</ul>";
// document.getElementById("list").innerHTML = list;

// for loop
// let a = 1;
// for (let i = 0; i < 100; i++) {
//   console.log(a + i);
// }

// for in loop
// let obj = {
//   name: "Harry",
//   role: "programmer",
//   company: "CodeWithHarry AI"
// }

// for in loop
// for (const key in obj) {
//        const element = obj[key];
//        console.log(key, element)
// }

// for of loop
// for (const c of "harry") {
//   console.log(c)
// }

// while loop
// let i = 0;
// while (i<6) {
//   console.log(i)
//   i++;
// }

// do while loop
// let i = 0;
// do {
//   console.log(i)
//   i++;
// } while (i<6);


// let j = 10;
// do {
//   console.log(j)
//   j++;
// } while (j<6);


// function nice(name) {
//   console.log("Hey " + name + " you are nice!")
//   console.log("Hey " + name + " you are good!")
//   console.log("Hey " + name + " your tshirt is nice!")
//   console.log("Hey " + name + " your course is good too!")
// } 
// nice("rohan")
// nice("shivam")

// function sum(a, b) {
//   console.log(a + b)
// }
// sum(3, 5)

// function sum(a, b, c = 3) {
//   return a + b + c
// }
// result1 = sum(3)
// result2 = sum(4, 6, 2)
// console.log("The sum of these number is: ", result1)
// console.log("The sum of these number is: ", result2)

// Arrow function
// const func1 = (x)=>{
//   console.log("I am an arrow function", x)
// }
// func1(55);
// func1(33);
// func1(44);

// for loop
// let sum = 0;
// let n = prompt("Enter the value of n")
// n = Number.parseInt(n)
// for (let i = 0; i < n; i++) {
//   sum += (i + 1) 
// console.log((i+1),"+")
// }
// console.log("sum of first " + n + " natural number is " + sum )
// console.log(i)

// let Name = "harry"
// console.log(typeof Name.length)
// let fruit = "bana\nna\rn\ta"
// console.log(fruit)


// let arr = [4,5,3,66,23,33];

// console.log(arr[2]);



// let mujib = [14,10,15,20,30,66,23,10,33];

// let minvalue = mujib[0];

// let i;

// for (i=0; i<9; i++) {

//   if (mujib[i] < minvalue) {
//     minvalue = mujib[i];
//   }
//   else {
//     minvalue = minvalue;
//   }

//   // document.write(mujib[i] *2);


// }

// document.write(minvalue);


// let Ali = [14,10,15,20,30,66,23,10,33];

// let maxvalue = Ali[0];

// let m;

// for (i=0; i<9; i++) {

//   if (Ali[i] > maxvalue) {
//     maxvalue = Ali[i];
//   }
//   else {
//     maxvalue = maxvalue;
//   }
// }

// document.write(maxvalue);

//10

// const myArr = [
//     {name:"X00",price:100 },
//     {name:"X01",price:100 },
//     {name:"X02",price:100 },
//     {name:"X03",price:100 },
//     {name:"X04",price:110 },
//     {name:"X05",price:110 },
//     {name:"X06",price:110 },
//     {name:"X07",price:110 },
//     {name:"X08",price:120 },
//     {name:"X09",price:120 },
//     {name:"X10",price:120 },
//     {name:"X11",price:120 },
//     {name:"X12",price:130 },
//     {name:"X13",price:130 },
//     {name:"X14",price:130 },
//     {name:"X15",price:130 },
//     {name:"X16",price:140 },
//     {name:"X17",price:140 },
//     {name:"X18",price:140 },
//     {name:"X19",price:140 }
//   ];

//   let txt = "";
//   myArr.forEach(myfunction);

//   function myfunction(value){
//     txt += value.price + " " + value.name + "<br>";
//   }

//   document.getElementById("demo").innerHTML = txt;

// value index Array

// const numbers = [45, 4, 9, 16, 25];

// let txt = "";
// numbers.forEach(myFunction);
// document.getElementById("demo").innerHTML = txt;

// function myFunction(value, index, array) {
//   txt += value + "<br>"; 
// }

// const num = [45, 4, 9, 16, 25];

// let text = "";
// num.forEach(myFunc);
// document.getElementById("demo1").innerHTML = text;

// function myFunc(value, index, array) {
//   text += array + "<br>"; 
// }

// const arr1 = [1, 2, 3, 4];

// const newarr = arr1.map((x) => [x * 2]);
// // [[2], [4], [6], [8]]
// console.log(newarr)
// const newarr1 = arr1.flatMap((x) => [x * 2]);
// // [2, 4, 6, 8]
// console.log(newarr1)
// // only one level is flattened
// const newarr2 =  arr1.flatMap((x) => [[x * 2]]);
// // [[2], [4], [6], [8]]
// console.log(newarr2)


// Let's say we want to remove all the negative numbers
// and split the odd numbers into an even number and a 1
// const a = [5, 4, -3, 20, 17, -33, -4, 18];
//     |\  \  x   |  | \   x   x   |
//    [4,1, 4,   20, 16, 1,       18]

// const result = a.flatMap((n) => {
//   if (n < 0) {
//     return ["negative number"];
//   }
//   return n % 2 === 0 ? [n] : [n - 1, 1];
// });
// console.log(result); // [4, 1, 4, 20, 16, 1, 18]


// const stations = ["New Haven", "West Haven", "Wt Hn", "Milford (closed)", "Stratford"];
// const line = stations
//   .filter((name) => !name.endsWith("(closed)"))
//   .flatMap((name, idx, arr) => {
//     // Without the arr argument, there's no way to easily access the
//     // intermediate array without saving it to a variable.
//     if (idx === arr.length - 1) return []; // last station has no next station
//     return [`${name} - ${arr[idx + 1]}`];
//   });
// console.log(line); // ['New Haven - West Haven', 'West Haven - Stratford']

// const arrayLike = {
//     length: 3 ,
//     0: 1,
//     1: 2,
//     2: 3,
//     3: 4, // ignored by flatMap() since length is 3
//   };
//   console.log(Array.prototype.flatMap.call(arrayLike, (x) => [x, x * 2]));
//   // [1, 2, 2, 4, 3, 6]

//   // Array-like objects returned from the callback won't be flattened
//   console.log(
//     Array.prototype.flatMap.call(arrayLike, (x) => ({
//       length: 1,
//       0: x,
//     })),
//   );
// [ { '0': 1, length: 1 }, { '0': 2, length: 1 }, { '0': 3, length: 1 } ]


// let number = [1,2,3,4,5,6,7,8,9,10];
// let x = 2;
// let num = number[0];

// for (i=1; i<=number.length; i++) {

//   let result =  x * num;
//   console.log(result);
// num++;

// document.write(number[i] *2);  
// }


// let n = 2;
// for (let i = 1; i <= 10; i++)
//     console.log(n + " * " + i +
//         " = " + n * i);

// document.getElementById("demo").innerHTML = "2 * 1 = " ( number[0] * 2);


// const array = [1,2,3,4,5,6,7,8,9,10]
// let t = 5;
// for (let i = 1; i <= array.length; i++) {
//   const element = array[i];
//   console.log(t + " * " + i +
//     " = " + t * i);
// }

// const array = [1,2,3,4,5,6,7,8,9,10];
// let n = 2;
// for (let i = 1; i <= 10; i++) {
//   const element = array[i];
//   console.log(n + " * " + i + " = " + n *i)
// }
// sort descending
// let compare = (a, b) => {
//     return b - a
// }
// let num = [45,4,55,1,6,44,33,9];
// num.sort(compare)
// console.log(num)

// sort descending
//  let compared = (a, b) => {
//   return a - b
// }
// let num1 = [45,4,55,1,6,44,33,9];
// num1.sort(compared)
// console.log(num1) 


// num = [3,5,1,2,4]
// for (let i = 0; i < num.length; i++) {
// console.log(num[i]);

// }


// foreach loop
// num = [3,5,1,2,4]
// num.forEach(element => {
//   console.log(element*element)
// });

// Array.from
// let name = 'harry';
// let arr = Array.from(name)
// console.log(arr)

// for of loop
// let num = [3,5,1,2,4];
// for (const i of num) {
//   console.log(i)
// }

// for of loop
// let num = [3,5,1,2,4];
// for (const i in num) {
//   console.log(num[i])
// }


//012345678 world
//4105236623133 world
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] < minvalue){
//     minvalue = arr[i];
//   }
// }
// console.log(minvalue)

// array map method
// let arr = [45,23,21]
// console.log(arr);
// let a = arr.map((value,index,array)=>{
//   console.log(value,index,array)
//   return value + 1;
// })
// console.log(a)

// array filter method
// let arr = [45,23,21,0,3,5]
// let a2 = arr.filter((a)=>{
//   return a < 10
// })
// console.log(a2)


// array reduce method
// let arr3 = [1,2,3,5,2,1]
// let newarr3 = arr3.reduce((h1, h2)=>{
//   return h1 + h2
// })
// console.log(newarr3)

// let arr = [1,2,3,4,5,6,7,83]
// let a;
// do {
//   a = prompt("Enter a number")
//   a = Number.parseInt(a)
//   arr.push(a)

// } while (a != 0);
// console.log(arr)


// let arr = [1,2,3,4,5,6,7,83,670,40,50]
// let n = arr.filter((x)=>{
//   return x%10 == 0
// })
// console.log(n)

// let arr = [1,2,30,4,83,55,670]
// let n = arr.map((x)=>{
//   return x*x
// })
// console.log(n)

// let arr = [1,2,3]
// let n = arr.reduce((x1, x2)=>{
//   return x1*x2
// })
// console.log(n)


// let runAgain = true;

// const candrive = (age)=>{
//   return age>=18?true:false
// }

// while (runAgain){
// let age = prompt("Enter your age")
// age = Number.parseInt(age)
//  if (age<0) {
//   console.error("please enter a valid age");
//   break;
//  }



// if (candrive(age)){
//   alert("yes you can drive")
// }
// else{
//   alert("you cannot drive")
// }
// runAgain = confirm("do you want to play again?")
// }

// let color = prompt("Enter the page background color")
// document.body.style.background = color; 

// let myArr = [5,22,77,99,4,0,4,48,54];
// let maxvalue = myArr[0];
// for (let i = 0; i < myArr.length; i++) {
//  if (myArr[i] > maxvalue) {
//   maxvalue = myArr[i];
//  }


// function percentage(obtain, total) {
//   result = obtain / total * 100;
//   console.log(result)
// }
// percentage(1000, 1100);


// function myfunnction(value) {
//   console.log(value % 2 == 0 ? "even" : "odd");
// }
// myfunnction(21);

// console.log(maxvalue)


// console.log("har\"".length)

// const myrray = [[1,2],[3,4],[5,6],[7,8]];

// const newarray = myrray.flat();
// document.getElementById('demo').innerHTML = newarray;


// const array = [1,2,3,4,5,6,7,8,9];

// const Newarray = array.flatMap(x=>[x, x * 10]);
// document.getElementById("demo1").innerHTML = Newarray;

// const myrray = [1,2,3,4,5,6,7,8,9,10];

// const newarray = myrray.flatMap(x => [x * 5]);
// document.getElementById("demo").innerHTML = newarray;


// const points = [12,2,43,24,11,33];
// document.getElementById("demo").innerHTML = points;

// points.sort(function(a, b){return a - b});
// document.getElementById("demo1").innerHTML = points;

// const point = [12,3,22,44,33,21,5,1];
// document.getElementById("demo").innerHTML = point;

// point.sort(function(a,b){return b - a});
// document.getElementById("demo1").innerHTML = point;


// const sentence = `the quick brown fox jumps over the lazy dog.`;
// const word = "fox";
// console.log(sentence.includes(word));
// console.log(`The word "${word}" ${sentence.includes(word) ? 'is' : "is not"} in the sentense`);

// let str2 = "please give Rs 1000"
// let amount = Number.parseInt(str2.slice(15))
// console.log(amount)
// console.log(typeof amount)  

// let num = [1,2,3,34,4]
// let r = num.push(56)
// console.log(num, r)


// function myfunction(){
//   let age = Number(document.getElementById("age").value)
//   if (isNaN(age)) {
//     voteable = "input is not a number";
//   } else {
//     voteable = (age < 18) ? "To young" : "Old enough";
//   }
//   document.getElementById("demo1").innerHTML = voteable + "to vote";
// }

// const x = '1' - 1 +  '1';
// console.log(x);


// console.log("Hello One");

// console.log("My name is " + "Hello Three");
// setTimeout(() => {
//   console.log("Hello two in 2 seconds")
// }, 2000);

// Simon Says Game
// let gameSeq = [];
// let userSeq = [];
// let btns = ["yellow", "grey", "purlple", "red"];

// let started = false;
// let level = 0;
// let highscore = 1;

// let h2 = document.querySelector("h2");
// let h3 = document.querySelector("h3");
// document.addEventListener("keypress", function(){
//     if (started == false) {
//         console.log("Game Started");
//         started = true;       
//         levelUp(); 
//     }
// });

// function btnFlash(btn){
//     btn.classList.add("flashBtn");
//     setTimeout(function() {
//         btn.classList.remove("flashBtn");
//     }, 500);
// }
// function userFlash(btn){
//     btn.classList.add("userFlash");
//     setTimeout(function() {
//         btn.classList.remove("userFlash");
//     }, 500);
// }

// function levelUp() {
//     userSeq = [];
//     level++;
//     if(level >= highscore){
//         highscore = level;
//     }
//     h2.innerText = `Level ${level}`;
//     let randIdx = Math.floor(Math.random() * 3);
//     let randColor = btns[randIdx];
//     let randBtn = document.querySelector(`.${randColor}`);
//     gameSeq.push(randColor);
//     console.log(gameSeq);
//     btnFlash(randBtn);
// }

// function checkAns(idx) {
//     if(userSeq[idx] === gameSeq[idx]) {
//         if (userSeq.length == gameSeq.length) {
//             setTimeout(levelUp, 1000);
//         }
//     } else {
//         h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any Key to Start.`;
//         h3.innerHTML =`Highest Score =  ${highscore}`;
//         document.querySelector("body").style.backgroundColor = "red";
//         setTimeout(function () {
//             document.querySelector("body").style.backgroundColor = "white";
//         }, 1000)
//         reset();
//     }
// }

// function btnPress() {
//     let btn = this;     
//     userFlash(btn);

//     userColor = btn.getAttribute("id");
//     userSeq.push(userColor);

//     checkAns(userSeq.length - 1);
// }

// let allBtns = document.querySelectorAll(".btn");
// for (btn of allBtns) {
//     btn.addEventListener("click", btnPress);
// }

// function reset() {
//     started = false;
//     gameSeq = [];
//     userSeq = [];
//     level = 0;
// }



// if statement

// first letter is a and length is greater than 3
// let str = 'apple';

// if((str[0]==='a' )&& (str.length > 3)){
//     console.log("good string")
// }else {
//     console.log("not a good string");
// }

// let num = 12;
// if((num % 3 == 0) && ((num - 2 === 11 || num -1 == 14))){
//     console.log("safe");

// }else{
//     console.log("un safe");
// }

// Nested if else
// let marks = 88;

// if(marks >= 33) {
//     console.log("pass");
//     if(marks >= 80) {
//         console.log("grade O");
//     } else {
//         console.log("grade A")
//     }
// } else {
//     console.log('Better luck next time!')
// }

// let num = 0;
// if(num){
//     console.log("num is not equal to 0");

// } else{
//     console.log("num is equal to 0");

// }

// let num = 210;

// if(num % 10 == 0){
//     console.log("good");

// } else {
//     console.log("bad");

// }

// let names = prompt("please enter your name");
// let age = prompt("please enter your age");

// alert(`${names} is ${age} years old`)

// let quarter = 4;

// switch(quarter){
//   case 1 : console.log("january, february,march");
//   break;

//   case 2 : console.log("aprail, may,june");
//   break;

//   case 3 : console.log("july ,august,september");
//   break;

//   case 4 : console.log("october, novenber,december");
//   break;

//   default : console.log("Not a quarter!");


// }

// let str = "apples";

// if((str[0] == "a" || str[0] == "A") && (str.length > 5)){
//   //  /                 /                       / 
//   // True       or    False = True => true && true = true
//   console.log("golden string")
// }else {
//   console.log("not a golden string")
// }


// let a = 5;
// let b = 218;
// let c = 13;

// if(a > b) {
//   if(a > c) {
//     console.log(a, "is largest");
//   } else {
//     console.log(c, 'is largest');  
//   }
// } else {
//   if(b > c) {
//     console.log(b, "is largest")
//   } else {
//     console.log(c, "is largest")
//   }
// }

// let num1 = 32;
// let num2 = 47852;

// if((num1 % 10) == (num2 % 10)) {
//   console.log('numbers have the same last digit which is',num1%10);
// } else {
//   console.log("numbers don't have the same last digit");
// }


// trim 
// let str = "       hel  low  "
// console.log(str.trim());

// let months = ["january","july","march","august"];
// months.splice(0,2,"july","june");
// console.log(months)

// Qs1. Write a JavaScript program to get the first n elements of an array. [n can be any
//   positive number].
//   For example: for array [7, 9, 0, -2] and n=3
//   Print, [7, 9, 0]

// let arr = [7,9,0,-2];
// let n = 3;
// // let ans = arr.slice(0,n);
// let ans = arr.slice(arr.length-n);
// console.log(ans)


// Qs2. Write a JavaScript program to get the last n elements of an array. [n can be any
//   positive number].
//   For example: for array [7, 9, 0, -2] and n=3
//   Print, [9, 0, -2]

//   Qs3. Write a JavaScript program to check whether a string is blank or not.
// let str = prompt('please enter a string')

// if(str.length == 0) {
//   console.log("string is empty");

// } else {
//   console.log('string is not empty');

// }

//   Qs4. Write a JavaScript program to test whether the character at the given (character)
//   index is lower case.
// let str = "APNAcollege";
//  let idx = 3;
//   if(str[idx] == str[idx].toLowerCase()) {
//     console.log("character is lowercase");

//   } else {
//     console.log("character is not lowercase");
//   }

//   Qs5. Write a JavaScript program to strip leading and trailing spaces from a string.



//   Qs6. Write a JavaScript program to check if an element exists in an array or not.

// for(let i=1; i<=3; i++) {
// console.log(`outer loop ${i}`);
//   for(let j=1; j<=3; j++){
//     console.log(j);
//   }
// }

// const favMovie = 'avator';

// let guess = prompt('guess my favorite movie');

// while ((guess != favMovie) && (guess != 'quit')) {
//   guess = prompt('wrong guess please try again');
// }

// if (guess == favMovie) {
//   console.log('congrats!!');

// } else {
//   console.log('you quit');
// }

// const fruit = ['mango','apple','banana','litchi','orange'];
//      fruit.push('banana')
// for(let i =0; i < fruit.length;i++) {
//   console.log(i,fruit[i])
// }
// reverse
// for(let i = fruit.length-1; i >= 0;i--) {
//   console.log(i,fruit[i])
// }

// let heroes = [
//   ['ironman','spiderman','thor'],
//   ['superman','wonder women','flash']
// ]

// for(let i=0; i<heroes.length; i++){
//   console.log(i, heroes[i],heroes[i].length);
//   for(let j=0; j<heroes[i].length;j++) {
//     console.log(`j= ${j},${heroes[i][j]}`);
//   }

// }



// // todo App
// let todo = [];

// let req = prompt("plese enter your request");

// while(true) {
//   if(req == 'quit') {
//     console.log("quitting app");
//     break;
//   }
//   if(req == 'list'){
//     console.log("---------------");
//     for(let i=0; i<todo.length;i++){
//       console.log(i,todo[i]);

//     }
//     console.log('---------------');

//   }else if(req == 'add'){
//     let task  = prompt('please enter the task you want to add');
//     todo.push(task);
//     console.log('task added');

//   } else if(req == 'delete'){
//     let idx = prompt('please enter the task index');
//     todo.splice(idx,1);
//     console.log('task deleted');

//   } else{
//     console.log('wrong request');

//   }
//   req = prompt('please enter your Request')
// }


// const classinfo = [
//   {
//     name1 : 'mujeeb',
//     grade: 'A+',
//     city: 'skd'
//   },
//   {
//     name1: 'ali',
//     grade: 'A',
//     city: 'swat'
//   }
// ]


// const Person = {
//   name: " J ane Doe" ,
//   age: 21,
//   city : " New J er s ey " ,
//   } ;
//   Person.city = " New Yor k " ;
//   Person.country = "Uni ted St a t es " ;
//   console.log( Person) ;


// function getsum(n) {
//   let sum = 0;
//   for (let i = 1; i <= n; i++) {
//     sum += i;
//   }
//   return sum;
// }
// console.log(getsum(4));
// console.log(getsum(10));
// console.log(getsum(100));
// console.log(getsum(1000));

// Qs1. Write a JavaScript function that returns array elements larger than a number.

// let arr = [8,9,10,1,2,3,4,5,6,7];
// let num = 5;

// function getElement(arr,num){
//   for(let i = 0; i < arr.length;i++){
//     if(arr[i] > num){
//       console.log(arr[i]);

//     }
//   }
// }
// getElement(arr,num)

// Qs2. Write a JavaScript function to extract unique characters from a string.
// Example: str = “abcdabcdefgggh” ans = “abcdefgh”

// let str = "abcdabcdefggghis";

// function getUnique(str) {
//   let ans = "";

//   for(let i=0; i<str.length; i++){
//     let currChar = str[i];
//     if(ans.indexOf(currChar) == -1){
//       ans += currChar;
//       console.log(str);
//       console.log(ans);

//     }
//   }
//   return ans;
// }
// getUnique(str)

// Qs3. Write a JavaScript function that accepts a list of country names as input and
// returns the longest country name as output.
// Example : country = ["Australia", "Germany", "United States of America"] output :

// "United States of America"

// let country = ["Australia", "Germany", "United States of America"];

// function longestName(country) {
//   let ansIdx = 0;

//   for(let i=0; i<country.length; i++){

//     let ansLen = country[ansIdx].length
//     let currLen = country[i].length

//     if(currLen = country[i].length > ansLen){
//       ansIdx = i;
//       // console.log(country[ansIdx]);
//       console.log(country[i]);


//     }
//   }
//   return country[ansIdx];
// }
// longestName(country)


// let str = 'apnacollege';


// function countVowels(str){

//   let count = 0;

//   for(let i=0; i<str.length; i++){
//     if(
//       str.charAt(i) == 'a' ||
//       str.charAt(i) == 'e' ||
//       str.charAt(i) == 'i' ||
//       str.charAt(i) == 'o' ||
//       str.charAt(i) == 'u'
//     ) {

//       count++;
//     }

//   }

//   console.log(count);

//   return count

// }

// countVowels(str);

// Qs5. Write a JavaScript function to generate a random number within a range
// (start, end).

// let start = 100;
// let end = 200;

// function generaterandom(start,end){

//   let diff = end - start;

//   console.log(diff);

//   return Math.floor(Math.random() * diff) + start;
// }
// generaterandom(start,end)

// const student = {
//   name: "shradha",
//   age:23,
//   eng: 95,
//   math:93,
//   phy:97,
//   getAvg() {
//     // console.log(this);
//     let avg = (this.eng + this.math + this.phy) / 3;
//     console.log(`${this.name} got avg of ${avg}`);
//     console.log(student.name);



//   }
// }

// student.getAvg()
// function getAvg(){
//   console.log(this);

// }
// getAvg()


// console.log('hello');
// console.log('hello');
// try{
//   console.log(a)
// } catch(err){
//   console.log('caught an error... a is not defined');
//   console.log(err);

// }

// console.log('hello2');
// console.log('hello2');
// console.log('hello2');

// const sum = (a,b) =>{
//   console.log(a+b);

// }
// sum(2,33)

// const object = { 
//   message : 'Hellow , World!',

//   logMessage(){
//     console.log(this.message);

//   }
// }
// setTimeout(object.logMessage,1000)

// let length = 14;
// const message = "Hellow, Earth! " 
// function callback() {
  
//   // console.log(this.length);
//   console.log(message);
  


// }

// const object = {

//   length: 5,
//   method(callback) {
//     callback();
//   },
// };
// object.method(callback, 1, 2);


// console.log("Hi there");

// setTimeout(() => {
//     console.log('apna college');
// }, 4000)

// console.log('Welcome to');
// console.log('Welcome to');

// console.log("Hi there");

// let id = setInterval(() => {
//     console.log('apna college')
// },2000);

// console.log(id)

// let id1 = setInterval(() => {
//     console.log("hellow world")
// },3000);
// console.log(id1)


// const student = {
//     name: "aman",
//     marks: 95,
//     prop: this, //global scope
//     getName: function () {
//         console.log(this);
//         return this.name;
//     },
//     getMarks: () => {
//         console.log(this); //parent's scope -> window
//         return this.marks;
//     },
//     getinfo1: function () {
//         setTimeout(() => {
//             console.log(this)
//         })
//     }
// }

// let id = setInterval(() => {
//     console.log("Hellow World1");   
//     console.log("Hellow World2");   
// }, 3000);

// setTimeout(() => {
//     clearInterval(id);
//     console.log("clear interval ran"); 
// }, 10000);

// const arrayAverage = (arr) => {
//     let total = 0;
//     for (let number of arr) {
//         total += number;
//     }
//     return total / arr.length;
// };
// let arr = [1,2,3,4,5,6];
// console.log(arrayAverage(arr));


// let num = 4;

// const isEven =  (num) => num % 2 == 0;

// let arr = [
//     {
//         name: "aman",
//         marks: 95,
//     },
//     {
//         name: "shradha",
//         marks: 94.4,
//     },
//     {
//         name: "khapra",
//         marks: 99
//     },
// ]

// arr.forEach((student) => {
//     console.log(student);
    
// })

// arr.forEach( function (el) {
//     console.log(el.marks);
    
// })

// let num = [1,2,3,4];

// let double = num.map((el) => {
//     return el * el *2
    
// })
// console.log(double);

// let num = [
//     {
//         name: "aman",
//         marks: 95,
//     },
//     {
//         name: "shradha",
//         marks: 94.4,
//     },
//     {
//         name: "khapra",
//         marks: 99
//     },
// ]

// let ans = num.map((el) => {

//     return el.marks / 10;
    
// })
//     console.log(ans);


// let nums = [1,2,3,4,7,8,2,9,10,12,11];

// let ans = nums.filter((el) => {
//     return el % 2 != 0;
// })
// console.log(ans);


// let num = [1,2,3,4];

// let finalVal = num.reduce((res,el) => {
//     console.log(res);
//     return res + el;
// })
// console.log(finalVal);

    
    // let arr = [111,4,2,5,77,79,399,233];

    // let max = -1;

    // for(let i=0; i<arr.length;i++){
    //     if(max < arr[i]){
    //         max = arr[i]
    //     }
    // }
    // console.log(max);


    // let ans = arr.reduce((max,el) => {
    //     if(max < el){
    //         return el;
    //     } else {
    //         return max
    //     }
            
    // });
    // console.log(ans);
    
    
// let nums = [10,20,30,40,5];

// let ans = nums.every((el) => el % 10 == 0  );

// console.log(ans);

// let nums = [10,20,30,40,5];

// let ans = nums.reduce((min,el) => {
//     if(min < el){

//         return min

//     } else {

//         return el

//     }
// })
// console.log(ans);

// let nums = [10,20,30,40,5];


// function getmin(nums){
//     let min = nums.reduce((min,el) => {
//         if(min < el){
//             return min;  
//         } else {
//             return el;
//         }
//     }) 
//     return min
// }
// console.log(getmin(nums));


// // square and sum the array elements using the arrow function and then find the average of the array
// let nums = [1,2,3,4,5]

// const square = nums.map((num) => num * num); //55

// console.log(square);

// let sum = square.reduce((acc,cur) => acc + cur,0)

// let avg = sum / nums.length;
// console.log(avg);


// Qs2. Create a new array using the map function whose each element is equal to the original element plus 5.
// let arr = [1,12,3,5,6,-3];

// let newarr = arr.map((el) => el + 5)
// console.log(newarr);

// Qs3. Create a new array whose elements are in uppercase of words present in the original array.

// let str = ["adam",'bob','catyln','donald'];

// console.log(str.map((string) => string.toLocaleUpperCase()));

// const duobleAndReturnArgs = (arr, ...args) => [
//     ...arr,
//     ...args.map((v) => v * 2),
// ];

// duobleAndReturnArgs([1,2,3,4],5,5);
// duobleAndReturnArgs([2],10,4)
// console.log(duobleAndReturnArgs([1,2,3,4],5,5));

// const mergeObjects = (obj1,obj2) => ({...obj1,...obj2});
// console.log(mergeObjects({a:1,b:2},{c:3,d:4}));

   
// const data = [
//     { name: 'Event 1', date: new Date('2023-01-15') },
//     { name: 'Event 2', date: new Date('2022-12-20') },
//     { name: 'Event 3', date: new Date('2023-03-05') }
// ];

// // Custom sorting function
// const sortByDate = (a, b) => {
//     return a.date - b.date;
// };

// // Sorting the array based on the 'date' property using the custom function
// data.sort(sortByDate);

// console.log(data);


 // Define a function to check if a given year is a leap year
 function leapyear(year) {
    // Return true if the year is divisible by 4 but not divisible by 100 unless it's also divisible by 400
    return (year % 100 === 0) ? (year % 400 === 0) : (year % 4 === 0);
}

// Test the function with various years and log the results to the console
console.log(leapyear(2016)); // Expected output: true
console.log(leapyear(2000)); // Expected output: true
console.log(leapyear(1700)); // Expected output: false
console.log(leapyear(1800)); // Expected output: false
console.log(leapyear(100));  // Expected output: false

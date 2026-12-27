// Datatypes-
// -Premitive
//  Number  any number is number
//  String  h hello these are strings
//  Boolean true false
//  undefined
//  null
//  BigInt
//  Symbol
// only one thing can be added
// these cant be changed

// -Non-Primitive
//   Object
//   Array
//   function
// alert
// confirm
// prompt
// var a =Number(prompt("Enter Any Number"))
// var b =Number(prompt("Enter Any Number"))
// console.log(a>b)
// conditional
// var age = Number(prompt("Enter Your age"))
// if(age>=18){
//     console.log("You can vote")
// }
// else{
//     console.log('You cant vote')
// }
// var num= Number(prompt("Enter Any Number"))

// console.log(num)
// var a=1
// while(a<=10){
//     console.log(num+'x'+a+'='+num*a)
//     a++
// }

// do {
//   var pass = prompt("Enter Your Password");
// } while (pass != 1234);

// console.log("Welcome;");

// var a =10

// var s ="jello"
// s=s.toUpperCase()
//  console.log(s)

// function getGrade(score) {
//   if (score >= 90 && score <= 100) return "A";
//   if (score >= 80 && score <= 89) return "B";
//   if (score >= 70 && score <= 79) return "C";
//   if (score >= 60 && score <= 69) return "D";
//   if (score >= 33 && score <= 59) return "E";
//   if (score >= 0 && score <= 32) return "Fail";
//     return "Invalid marks";

// }
// console.log(getGrade(99));

// rock paper scissors game
// function rps(user,computer){
//     if (user===computer)return"draw";
// if ( user==="rock" && computer==="scissor") return "user";
// if ( user==="scissor" && computer==="paper") return "user";
// if ( user==="paper" && computer==="rock") return "user";
//     return "computer"
// }
// rps("rock","scissor")

// table of 5
// for (let i = 1; i < 11; i++){
//     console.log(`8 * ${i} = ${8 * i}`);

// }

// sum of numbers 1 to 100
// let sum =0;
// for ( let i =1 ; i<101; i++){
// sum = sum + i

// }console.log(sum)

// print number btw 1 to 50 that are divisible by 3

// for ( let i=1; i<51; i++){
//     if (i%3===0){
//         console.log(i)
//     };

// }

// ask user for Number is either even or odd
// let val =prompt("Enter Any Number");
// for(let i=1; i<=val; i++){
//     if  (i % 2===0){
//         console.log(`${i} is even`)

//     }
//     else{
//         console.log(`${i} is odd`)
//     }
// }

// divide by 3 and 5 in range of 100
// for (let i=1; i<101;i++){
//     if (i%3===0 && i%5===0){
//         console.log(i)
//     }

// }

// break and continue
// loop stop multiple of 1 to 100
// for (let i = 1; i < 101; i++) {
//   console.log(i);
//   if (i % 7 === 0) {
//     break;
//   }
// }


// skip
// for (let i=1; i<21;i++)
// {
//     if(i%3===0)continue;
//     console.log(i)
// }
// print 5 odd numbers only 
// let count =0;
// for (let i=1; i<101;i++)
// {
//     if(i%2===1){
//         count++;
//         console.log(i)
//     }
//     if (count===5)break;
// }
// let count =0;
// for (let i=1; i<31;i++)
// {
//   if (i %3===0){
//     count++;
//   }
// } console.log(count)

// for (let i =1; i<51;i++){
// if(i%5===0){
// console.log(i);}
// }
 
// functions

// IIFE immediately invoked function expression This is used to create a private scope variable
// (function(){
//     console.log('hello people');
// })()

// (()=>console.log('Hello'))();
// (()=>console.log('Hello people'))();

// var a=()=>{
// console.log('hello pro player')
// }
// a()

// function bc(a,b){
//     return a+b;
// }
//  console.log(bc(1)) this returns nan as (1 is number where as 2 value is not defined so it displays Undefined so it call it NaN  we cant add number and a String)
//  console.log(bc(1,3)) works
//  console.log(1,3,3)3 is ignored so it wont work only two variables are defined

// this is callback use of function
// function footPath(f){
//     console.log("hey i am footpath",f)
// }
// function mainRoad(len,a){
//     console.log("hey this is main",len)
//     a(len/10)
// }

// mainRoad(88,footPath)



// an array is an ordered list of  values  . It's how we store  collections in java script

// let arr = [10,20,30,40,50]
// arr.push(88) add new elem at last

// console.log(arr)
// arr.pop() remove Element from last
// console.log(arr)
// arr.unshift(1) add at first Element
// console.log(arr)
// arr.shift()remove at first
// console.log(arr)
// arr.splice(3,1,88) remove or add anywhere (index,deletecount,add)
// console.log(arr)
// let arr = [10,20,30,40,50]
// console.log(arr)
// arr[10]=80
// console.log(arr)
// let j= [10,20.2,'jatin',[10,20,30,40,5,0]]
// console.log(j)


// let arr = [10,20,30,40,50,60,70,80,90,100]
// console.log(arr)
// arr.reverse()
// console.log(arr)

// let array= [1,15,46,57,633,71,15,64,67,99,68,526,21,56,44,62]
// console.log(array)
// array.sort()
// console.log(array)
// array.sort((a,b)=>a-b)
// console.log(array)
// let a= [ 10,20,30,40,60,70,80]

// for (let i=0;i<a.length;i++){
//     console.log(a[i])
// }

// for (value of a ){
//     console.log(value)
// }
// let arr =[10,20,30,40,50]
//  let a = arr.slice(2,4)
//  let b =[1,2,3,4,5,6,7,8,9,10]
// console.log(a)
// let bc =arr.concat(b)
// console.log(bc)
// let arr2 = b.includes(2)
// console.log(arr2)
// let arr1 = [10,20,30,40]
// console.log(arr1)
// let arr3=[...arr1]
// arr3.push(99)
// console.log(arr3)
// console.log(arr1)

// foreach - use for  iteration
// map - transform
// filter - filter 
// reduce - reduce

let arr = [10,20,30,40,50,60 ]
let run = ()=>{
    console.log("hello")
}
arr.forEach(run)
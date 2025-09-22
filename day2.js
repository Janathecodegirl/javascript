//this code print hello world
console.log("hello world!");
//arithmetic operators
// let a=5;
// let b=2;
// console.log("a=",a, "& b=",b);
// console.log("a+b=",a+b);
// console.log("a-b=",a-b);
// console.log("a*b=",a*b);
// console.log("a/b=",a/b);
// console.log("a%b=",a%b);
// console.log("a**b=",a**b);
// unary operator
// let a=5;
// let b=2;
// console.log("a=",a, "& b=",b);
// a=a+1;
// console.log(a);
// console.log("a++=",a++);
// console.log("a=",a);
// console.log("++a=",++a);
//assignment operators//
// let a=5;
// let b=2;
// a+=4; //a=a+4
// console.log("a=",a);
// a-=4; //a=a-4
// console.log("a=",a);
// b-=4; //a=a-4
// console.log("b=",b);
// a*=4; //a=a*4
// console.log("a=",a);
// a/=4; //a=a/4
// console.log("a=",a);
// a%=4; //a=a%4
// console.log("a=",a);
// a**=4; //a=a**4
// console.log("a=",a);
//comparison operators
// let a=5;
// let b=2;
// console.log("a==b",a==b);
// console.log("a!=b",a!=b);
// let a=5;//number
// let b="2";//string
// console.log("a==b",a==b);
//strict version of comparison operators
// let a=5;
// let b="2";
// console.log("a===b",a===b);
//logical operators
// let a=7;
// let b=6;
// let cond1 =a>b;//true
// let cond2 =a===7;//true
// console.log("cond1 && cond2 =",cond1  && cond2);
// let cond1 =a>b;//true
// let cond2 =a===6;//false
// console.log("cond1 && cond2 =",cond1  && cond2);

//conditional statements//
// let age=16;

// if(age>18){
//     console.log("can vote");
// }
// if(age<18){
//     console.log("cannot vote");
// }
// let mode="dark";
// let color;
// if(mode==="dark"){
//     color="black";
// }
// if(mode==="light"){
//     color="white"
// }
// console.log(color);
// let mode="dark";
// let color;
// if(mode==="dark"){
//     color="black";
// } else {
//     color="white";
// }
// console.log(color);
//odd even 
// let num=10;
// if (num%2===0){
//     console.log("even");
// }else {
//     console.log("odd");
// }
// let mode="dark";
// let color;
// if (mode==="dark"){
//     color="black"
// }else if(mode==="blue"){
//     color="blue"
// }else if(mode==="pink"){
//     color="pink"
// }else{
//     color="white"
// }
// console.log(color);
// if (mode==="dark"){
//     console.log(mode);
// }
//ternary operator
// let age=25;
// let result=age>=18?"adult":"not adult";
// console.log(result);
let score=prompt("enter ur score(0-100):");
let grade;
if(score>=90 &&score<=100){
    grade="a";
}
else if(score>=90 &&score<=100){
    grade="a";
}
else if(score>=70 &&score<=89){
    grade="b";
}
 else if(score>=60 &&score<=69){
    grade="a";
}
else if(score>=50 &&score<=59){
    grade="a";
}
else if(score>=0 &&score<=49){
    grade="a";
}
console.log("according to ur scores,your grades was",grade);

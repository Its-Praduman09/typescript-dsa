// let num: number = 485;

// // 1. Last digit nikalna (% 10)
// let lastDigit: number = num % 10;
// console.log("Last Digit:", lastDigit);

// // 2. Last digit hatana (Math.floor)
// let remainingNum: number = Math.floor(num / 10);
// console.log("Remaining Number:", remainingNum);

// let num:number=452

// //  find last digit number

// let lastDigit:number=num%10
// console.log("Last Digit",lastDigit)

// let remaningNumber:number=Math.floor(num/10)
// console.log("remaning Number",remaningNumber)

// sum of all digit
 let num:number=485
let sum:number=0
 while(num!=0){ // 485>0
    let digit:number=num%10
    sum+=digit
    num=Math.floor(num/10)
 }
 console.log("total Sum",sum)
let num:number=-485

while(num!=0){
    let digit:number=num%10
    console.log(digit)
    num=Math.trunc(num/10)
}
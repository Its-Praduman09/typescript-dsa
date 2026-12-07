// I solved Reverse an Array using the Two-Pointer in-place approach in $O(n)$ time and $O(1)$ space."


// let arr=[10,20,30,40,50]
// let left=0;
// let right=arr.length-1

// console.log(left)
// console.log(right)
// while(left<right){ //2<2
//     let temp=arr[left] // 20
//     arr[left]=arr[right] //40                                             [50,40,30,20,10]
//     arr[right]=temp
// left++;
// right --
// }
// console.log(arr)


function reverseArray(arr:number[]):number[]{
    let left=0;
    let right=arr.length-1
    while(left<right){
        let temp=arr[left]
        arr[left]=arr[right]
        arr[right]=temp
        left++;
        right--
    }
    return arr
}

console.log(reverseArray([50,40,30,20,10]))
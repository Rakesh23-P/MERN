let arr = [1,2,3,4,5,6,7,8,9]

arr.forEach(element => {
    console.log(element)
});

// let arr1 = ["Apple", "Banana", "Grapes"]
// arr.map(p=>{
//     console.log(p)
// })

let arr2 = [1,2,3,4,5,6,7,8,9,10]
let even = arr2.filter(num => num%2==0)
console.log(even)

let arr3 = [2,34,35,66,73,100]
let large = arr3.find(p => {
    return p >=23})
console.log(large)

let number = [1,2,4,5,7,8]
let sum = number.reduce((acc, num) => {
    return acc+num
}, 0)
console.log(sum)
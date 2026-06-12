// Take 4 variable a, b, c and d add any 2 variable if both greater than 50 then show true
// if 2 variable sum either a + b or c+d greater than 100 then show true
// if 2 variable sum such as a+b and c+d both is less than 50 then show true

let a = 60
let b = 70
let c = 20
let d = 40

let condition1 = ((a+b > 50) && (c+d > 50))
console.log("Condition1:" ,condition1)

let condition2 = ((a+b>100) || (c+d >100))
console.log("condition2:", condition2)

let condition3 = ((a+b<50) && (c+d)<50)
console.log("condition3", condition3)
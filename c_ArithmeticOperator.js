// 1. Arithmetic operators
let a = 10
let b = 20
console.log("Addition :", a+b)
console.log("Subtraction :", a-b)
console.log("Multiplication :", a*b)
console.log("Division :", a/b)
console.log("Modulo Division :", a%b)
console.log("Exponenet :", a**b)

// 2. Assignment Operators
let x = 10;
x += 5;
x -= 2;
x *= 3;
x /= 2;
console.log("Assignment Result is :", x);

// 3. Comparison Operators
console.log(a == "10");   
console.log(a === "10");  
console.log(a != b);      
console.log(a > b);       
console.log(a < b);      
console.log(a >= b);      
console.log(a <= b);      

// 3. Logical Operators
let p = true;
let q = false;

console.log("AND:", p && q);
console.log("OR:", p || q);
console.log("NOT:", !p);

// 4. Increment & Decrement
let count = 5;
console.log(++count); 
console.log(--count); 

// 5. Type Operator
let age = 50
console.log(typeof (age));

// 6. Bitwise Operators
let m = 5; 
let n = 3; 

console.log("Bitwise AND:", m & n);
console.log("Bitwise OR:", m | n);
console.log("Bitwise XOR:", m ^ n);
console.log("Left Shift:", m << 1);
console.log("Right Shift:", m >> 1);

// 7. String Operator
let firstName = "Rakesh";
let lastName = "Patel";
console.log(firstName + " " + lastName);
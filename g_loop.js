// for sum numbers
// let sum = 0
// for(let i=1; i<=10; i++){
//     sum = sum + i
// }
// console.log(sum)


// for factorial
// let fact = 1
// let n = 4
// for(let i=1; i<=n; i++){
//     fact = fact*i
// }
// console.log(fact)
 


//for prime number
// for(let i=1; i<=85; i++){
//     if(i%2 === 0){
//         console.log(i +" "+"is Even")
//     }
//     else{
//         console.log(i +" "+ "is odd")
//     }
// }



// for prime number
// for(let num = 2; num <= 85; num++){
//     let isprime = true
//     for(let i=2; i<num; i++){
//     if(num %i === 0){
//         isprime = false
//         break
//     }
// }
// if(isprime){
//     console.log(num)
// }
// }



//for count digit
// let num = 125
// let count = 0
// while(num > 0){
//     count++
//     num = Math.floor(num/10)
// }
// console.log(count)

// for using while loop
let num = 2;
while (num <= 100) {
    let i = 2;
    let isPrime = true;
    while (i < num) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
        i++;
    }
    if (isPrime) {
        console.log(num);
    }
    num++;
}
const marker ={
            name: "camlin",
            price: 35,
            colour:"Black"
}
const marker1 ={
            name:"Natraj",
            price:20,
            colour:"Red"
}
console.log(marker)
console.log(marker.price)
console.log(marker["price"])

// for update
marker.price = 60
console.log(marker.price)

// for delete
delete marker.price 
console.log(marker)
// create a object of five property and delete the fourth property, 
// and update the second and third property both

const shop = {
    name : "Rakesh's shop",
    location :"Lucknow",
    price_of_lap :180000,
    open_time : "9AM",
    close_time :"10PM"
}

console.log(shop)

delete shop.open_time
console.log(shop)

shop.location = "Kanpur"
shop.price_of_lap = 170000
console.log(shop)
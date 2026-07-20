const car = {
    "brand" : "Toyata",
    "model" : "Land Cruiser",
    "year" : 2023,
    "color" : "Black"
};

console.log("The car object is: ");
console.log(car);

//delete

delete car.model;

console.log("After deleting");
console.log(car);

//length

console.log("\nAfter deleting", Object.keys(car).length);
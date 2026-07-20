const car = {
    brand: "Toyata",
    model: "Land Cruiser",
    year: 2023,
    color: "Black"
};

//print all properties

console.log("Car Object: ");
console.log(car);

//delete second property (model)

delete car.model;

//print object after delete

console.log("\nAfter deleting second property: ");
console.log(car);

//get no of properties

console.log("\nLength of object", Object.keys(car).length);
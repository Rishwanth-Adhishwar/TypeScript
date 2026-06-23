"use strict";
class Car {
    brand;
    speed;
    fuel;
    constructor(brand, speed, fuel) {
        this.brand = brand;
        this.speed = speed;
        this.fuel = fuel;
    }
    accelerate() {
        this.speed += 10;
        console.log(`Accelerating to ${this.speed} km/h`);
    }
    refuel() {
        console.log(`Refueled. Fuel is now ${this.fuel} liters`);
    }
    honk() {
        console.log("Honk Honk!");
    }
    displayCarInfo() {
        console.log(`Brand: ${this.brand}`);
        console.log(`Speed: ${this.speed} km/h`);
        console.log(`Fuel: ${this.fuel}`);
        this.refuel();
        this.honk();
    }
}
let myCar = new Car("BMW", 140, "Petrol");
console.log(`Brand: ${myCar.brand}`);
myCar.accelerate();
//console.log(`Speed: ${myCar.speed}`);
//myCar.refuel();
//myCar.honk();
myCar.displayCarInfo();

class Car {
    public brand: string;
    private speed: number;
    protected fuel: string;

    constructor(brand: string, speed: number, fuel: string) {
        this.brand = brand;
        this.speed = speed;
        this.fuel = fuel;
    }
    public accelerate() {
        this.speed += 10;
        console.log(`Accelerating to ${this.speed} km/h`)
    }
    private refuel() {
        console.log(`Refueled. Fuel is now ${this.fuel} liters`);
    }
    protected honk() {
        console.log("Honk Honk!");
    }
    public displayCarInfo() {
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
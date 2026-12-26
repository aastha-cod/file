// =======================================
// TASK 1: Base Vehicle Class & Car Class
// =======================================
class Vehicle {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
  }
}

class Car extends Vehicle {
  // Task 3.2: Private property for rate
  #ratePerDay;

  constructor(brand, model, carId, ratePerDay) {
    super(brand, model); // Calls Vehicle constructor
    this.carId = carId;
    this.#ratePerDay = ratePerDay;
  }

  // Task 3.2: Getter and Setter for private rate
  getRate() {
    return this.#ratePerDay;
  }

  setRate(amount) {
    if (amount > 0) {
      this.#ratePerDay = amount;
    } else {
      console.log("Rate must be greater than 0.");
    }
  }

  // Task 1 & Task 5: Calculate rent with input validation
  calculateRent(days) {
    if (days <= 0) {
      console.log("Invalid number of days");
      return 0;
    }
    return this.#ratePerDay * days;
  }

  displayDetails(days) {
    console.log(`Car ID: ${this.carId}`);
    console.log(`Vehicle: ${this.brand} ${this.model}`);
    console.log(`Rate per day: Rs. ${this.#ratePerDay}`);
    console.log(`Rent for ${days} days: Rs. ${this.calculateRent(days)}`);
    console.log("-------------------------");
  }
}

// Creating two car objects (Task 1)
console.log("=== TASK 1: CAR RENTALS ===");
const car1 = new Car("Toyota", "Innova", "C101", 2500);
const car2 = new Car("Honda", "City", "C102", 1800);

car1.displayDetails(3);
car2.displayDetails(5);


// ==========================================
// TASK 2: Bike Class (with 10% discount > 7 days)
// ==========================================
class Bike extends Vehicle {
  constructor(brand, model, bikeId, ratePerDay) {
    super(brand, model);
    this.bikeId = bikeId;
    this.ratePerDay = ratePerDay;
  }

  // Task 2 & Task 5: Calculate rent with validation and discount
  calculateRent(days) {
    if (days <= 0) {
      console.log("Invalid number of days");
      return 0;
    }

    let totalRent = this.ratePerDay * days;
    if (days > 7) {
      totalRent = totalRent * 0.9; // 10% discount
    }
    return totalRent;
  }

  displayDetails(days) {
    console.log(`Bike ID: ${this.bikeId}`);
    console.log(`Vehicle: ${this.brand} ${this.model}`);
    console.log(`Rate per day: Rs. ${this.ratePerDay}`);
    console.log(`Rent for ${days} days: Rs. ${this.calculateRent(days)}`);
    console.log("-------------------------");
  }
}

console.log("\n=== TASK 2: BIKE RENTAL ===");
const bike1 = new Bike("Royal Enfield", "Classic 350", "B201", 800);
bike1.displayDetails(10); // Expected: Rs. 7200


// ==========================================
// TASK 3: Access Modifiers (Public & Private)
// ==========================================
console.log("\n=== TASK 3: ACCESS MODIFIERS ===");
// 3.1 Public properties
console.log(`Public Access -> Brand: ${car1.brand}, Model: ${car1.model}`);

// 3.2 Private properties
console.log("Accessing car1.ratePerDay directly:", car1.ratePerDay); // Outputs: undefined
console.log("Reading rate via getRate():", car1.getRate());

car1.setRate(2700);
console.log("Updated rate via setRate(2700):", car1.getRate());
car1.setRate(-500); // Rejected by validation
// Resetting back to 2500 for Task 6 comparison
car1.setRate(2500);


// ==========================================
// TASK 4: Multi-level Inheritance (ElectricCar)
// ==========================================
class ElectricCar extends Car {
  constructor(brand, model, carId, ratePerDay, batteryCapacity) {
    super(brand, model, carId, ratePerDay); // Calls Car constructor
    this.batteryCapacity = batteryCapacity;
  }

  showBattery() {
    console.log(`${this.brand} ${this.model} Battery Capacity: ${this.batteryCapacity} kWh`);
  }
}

console.log("\n=== TASK 4: ELECTRIC CAR ===");
const eCar1 = new ElectricCar("Tata", "Nexon EV", "E301", 2000, 40.5);
eCar1.showBattery();
console.log(`Rent for 2 days: Rs. ${eCar1.calculateRent(2)}`); // Expected: Rs. 4000


// ===============================
// TASK 5: Input Validation Check
// ===============================
console.log("\n=== TASK 5: VALIDATION CHECK ===");
console.log("Returned rent for 0 days:", car1.calculateRent(0));
console.log("Returned rent for -2 days:", bike1.calculateRent(-2));


// =======================
// TASK 6: Compare Rent
// =======================
console.log("\n=== TASK 6: HIGHEST RENT COMPARISON ===");
const rentCar1 = car1.calculateRent(3);   // 7500
const rentCar2 = car2.calculateRent(5);   // 9000
const rentBike1 = bike1.calculateRent(10); // 7200

if (rentCar1 >= rentCar2 && rentCar1 >= rentBike1) {
  console.log(`Highest rent is ${car1.brand} ${car1.model} at Rs. ${rentCar1}`);
} else if (rentCar2 >= rentCar1 && rentCar2 >= rentBike1) {
  console.log(`Highest rent is ${car2.brand} ${car2.model} at Rs. ${rentCar2}`);
} else {
  console.log(`Highest rent is ${bike1.brand} ${bike1.model} at Rs. ${rentBike1}`);
}

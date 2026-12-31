// class Vehicle{
//     type = "land";
//     doors = 4;
//     wheels = 4;
//     engine="V8"
// }

// const car1 = new Vehicle();
// const car2 = new Vehicle();

// console.log(car1)
// console.log(car2)

//example-2

class User{
    // name = "Admin";
    // age = 24;
    // city = "Noida";

    constructor(n,age,ct){
        this.name = n;
        this.age = age;
        this.city=ct
    }
}

const u1 = new User()
console.log(u1)

const u2 = new User("kj", 24, "noida")
console.log(u2)
// Number 1.
let students= ["Aarav", "Diya", "Rahul", "Meera", "Rohit"];

students.forEach((name) => console.log(name));

// Number 2.
console.log("First name:", students[0]);
console.log("Last name:", students[students.length - 1]);

// Number 3.
students.push("Apple", "Mango");
console.log(students);

// number 4.
students.pop();
console.log(students);

// number 5.
student.unshift();
console.log(students);

//number 6.
student.shift()
console.log(students);

//number 7.
let result = student.slice(1,2);
console.log(result);

//number 8.
student.splice(1,2);
console.log(students);

// number 10.
let number = [10,20,30,40,50,60,70,90,100];

let result = number.map(function(num){
    return num * 2;
});
console.log(result);

// number 11.
let numbers = [10, 45, 60, 80, 30, 90,70];
 let result = numbers.filter((num) => {
    return num > 50;
});
console.log(result);

//number 12.
let numbers = [10, 45, 60, 80, 30, 90];
 let result = numbers.find((num) => {
    return num > 25;
});
console.log(result);

//number 13.
let result=0;
let numbers = [10, 45, 60, 80, 30, 90];
 numbers.forEach(function(numbers) {
    result+= numbers;
});
console.log(result);

//number 14.

let numbers = [10, 45, 60, 80, 30, 90];
let result = numbers.sort((a, b) => a - b);
console.log(result);

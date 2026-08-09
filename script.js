// Task 1 -
const collegeName = "jairam College";
let studentName = "Nadheen";
var studentAge = 21;

console.log(collegeName);
console.log(studentName);
console.log(studentAge);

// Task 2
let mobilePrice = 25000;

mobilePrice = 27000;

console.log(mobilePrice);

// Task 3

const companyName = "Google";

console.log(companyName);

// Task 4
console.log("Login Successful");

console.warn("Password is Weak");

console.error("Network Error");

// Task 5 
let myName = "Nadheen";
let myAge = 21;
let isDeveloper = true;
let myAddress;

console.log(myName, typeof myName);
console.log(myAge, typeof myAge);
console.log(isDeveloper, typeof isDeveloper);
console.log(myAddress, typeof myAddress);

// Task 6 

let cart = [
    "Laptop",
    "Mouse",
    "Keyboard",
    "Headset",
    "Monitor"
];

console.log(cart[0]);
console.log(cart[2]);
console.log(cart[cart.length - 1]);

// Task 7
let movies = [
    "Leo",
    "Vikram",
    "Master",
    "Jailer",
    "Kaithi",
    "Ghilli"
];

console.log(movies[1]);
console.log(movies[4]);
console.log(movies[movies.length - 1]);

// Task 8 
let employee = {
    name: "Arun",
    age: 25,
    department: "IT",
    skills: [
        "HTML",
        "CSS",
        "JavaScript"
    ],
    salary: 35000
};

console.log(employee.name);
console.log(employee.department);
console.log(employee.skills[0]);
console.log(employee.salary);

// Task 9
let product = {
    productName: "Smartphone",
    brand: "Samsung",
    price: 30000,
    colors: [
        "Black",
        "Blue",
        "White"
    ]
};

console.log(product.brand);
console.log(product.price);
console.log(product.colors[1]);

// Task 10 

let numberOne = 20;
let numberTwo = 5;

console.log(numberOne + numberTwo);
console.log(numberOne - numberTwo);
console.log(numberOne * numberTwo);
console.log(numberOne / numberTwo);
console.log(numberOne % numberTwo);
console.log(numberOne ** numberTwo);

//Task 11

let incrementNumber = 5;

incrementNumber++;
console.log(incrementNumber);

++incrementNumber;
console.log(incrementNumber);

incrementNumber--;
console.log(incrementNumber);

--incrementNumber;
console.log(incrementNumber);


//Task 12
let task12a = 10;

let task12b = task12a++;

let task12c = ++task12b;

console.log(task12a);
console.log(task12b);
console.log(task12c);

//Task 13
let task13x = 7;

let task13y = --task13x;

let task13z = task13y++;

console.log(task13x);
console.log(task13y);
console.log(task13z);

//Task 14

let school = {
    schoolName: "senguther Matric School",
    principal: "Mr. Kumar",
    totalStudents: 1200,
    classes: [
        "6th",
        "7th",
        "8th",
        "9th",
        "10th"
    ]
};

console.log(school.schoolName);
console.log(school.principal);
console.log(school.classes[school.classes.length - 1]);

//Task 15

let groceries = [
    "Rice",
    "Sugar",
    "Milk",
    "Bread",
    "Eggs",
    "Oil",
    "Salt",
    "Biscuits"
];

console.log(groceries[0]);
console.log(groceries[3]);
console.log(groceries[groceries.length - 1]);

//Task 16

let username = "Nadheen";
let email = "nadheen@gmail.com";
let userAge = 21;
let isPremium = true;

console.log(username, typeof username);
console.log(email, typeof email);
console.log(userAge, typeof userAge);
console.log(isPremium, typeof isPremium);

//Task 17
var variableA = 10;
let variableB = 20;
const variableC = 30;


variableA = 100;
variableB = 200;

// variableC = 300;  // Error

console.log(variableA);
console.log(variableB);
console.log(variableC);

// Redeclare

var variableA = 500;

// let variableB = 600;      // Error
// const variableC = 700;    // Error

console.log(variableA);

//task 18
let tamilMarks = 85;
let englishMarks = 90;
let mathsMarks = 95;

let totalMarks = tamilMarks + englishMarks + mathsMarks;

let averageMarks = totalMarks / 3;

console.log(totalMarks);
console.log(averageMarks);

//Task 19

let companyDatabase = {
    company: "TechSoft",
    employees: [
        "Arun",
        "Kumar",
        "Priya",
        "Divya"
    ],
    location: "Chennai",
    foundedYear: 2015,
    CEO: "Ravi"
};

console.log(companyDatabase.CEO);
console.log(companyDatabase.location);
console.log(companyDatabase.employees[0]);

//Task 20

let profile = {
    name: "Nadheen",
    city: "Thanjavur",
    hobbies: [
        "Coding",
        "Cricket",
        "Music"
    ],
    age: 21
};

console.log(profile.name);
console.log(profile.hobbies[1]);
console.log(profile.age);
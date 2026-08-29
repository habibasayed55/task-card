/*
var playerOnechoice = "Rock"
var playerTwochoice = "Paper"
if (playerOnechoice === playerTwochoice)
{console.log("true");
}
else if (
    (playerOnechoice === "Rock" && playerTwochoice === "Paper")||
    (playerOnechoice === "Paper" && playerTwochoice ==="Rock")
)
{
console.log("playerOnechoice wins")}
else {
console.log("playerTwochoice wins")

}*\
*/


/*

var num = "Habiba"
var age = 19
var grade = 89

if ( grade >= 90)
{
    console.log("Student Status: Excellent")
    
}

else if (grade >= 80 && grade <= 89)
{
    console.log("Student Status:Good");

}
else if (grade >= 70 && grade <= 79)
{
    console.log("Student Status:Average");

}
else if (grade >= 60 && grade <= 69)
{
    console.log("Student Status:Pass");

}
else {
    console.log("Fail")
}*\
*/


/*for (let i = 0; i <= 10; i++) {
    console .log(`Hello `);
    
}
let i = 0
while (i <= 10) {
    console.log(`Habiba`);
    i++
    
}
do{
    console.log(i);
    i++
}
while(i <= 6);
console.log(`World`);

function getAvg(num1,num2) {
    console.log((num1+num2)/ 2);
    
}

getAvg(20,10);/*
*/
/*var person = {
    fullname: `Habiba`,
    age: 23,
    gender:`female`,
    city:`cairo`,
    brother: {
        fullname:`zayed`,
        age:15,
        gender:`male`,

    }

}
console.log(person);
console.log(person.brother.fullname);
person.developer = `ahmed`;
delete person.city;
console.log(person);

/* var person = {
 username: `Ahmed`,.
     age: 25,
    gender:`female`,
    city:`alex`,
    phone: 011,
 }

username = window.prompt("enter the name");
console.log(username);


if (person.age <= 50 )
{
    age = window.prompt("enter the age");
    console.log(age);

}
    
else
     {
console.log("unsuitable");
    
}
 gender = window.prompt("enter the gender");
console.log(gender);

if (person.city !== "cairo")
{
city = window.prompt("enter the city");
console.log(city);

}
else {
    console.log("unsuitable");
}
phone = window.prompt("enter the phone");
console.log(phone);*/
/*let items = document.getElementsByTagName("h1");
console.log(items);
let clas = document.getElementsByClassName("item2");
let id = document.getElementById("item3");
let element = document.querySelector("p");
let querySelectorAll = document.querySelectorAll("div");

console.log( element);*/
/*function userClick() {
  alert('User click on a div Element');
}

let divElements = document.querySelectorAll('.item');

for (let i = 0; i < divElements.length; i++) {
  divElements[i].addEventListener('click', function () {
    userClick();
  });
}*/
/*let nameInput = document.querySelector("#name");
let ageInput = document.querySelector("#age");
let jobInput = document.querySelector("#job");
let button = document.querySelector("#submitBtn");

button.addEventListener("click", function () {

    if (nameInput.value === "" || ageInput.value === "" || jobInput.value === "") {
        alert("Please fill all fields");
    } else {

        console.log("Name: " + nameInput.value);
        console.log("Age: " + ageInput.value);
        console.log("Job: " + jobInput.value);

        if (ageInput.value < 18) {
            alert("You are under age");
        } else {
            alert("Registration Completed");
        }

    }

});*/
/*"use strict";

let div = document.createElement("div");

div.classList.add("box");

div.classList.remove("box");

let text = document.createTextNode("Hello from JS");
div.appendChild(text);

document.body.appendChild(div);

let name = "Habiba";
const age = 19;

console.log(name);
console.log(age);

function welcome(user = "Guest") {
    console.log(`Welcome ${user}`);
}

welcome("Habiba");
welcome();*/
/*const employees = [
  { id: 1, name: "Ahmed", age: 22, salary: 6000, department: "IT", active: true },
  { id: 2, name: "Sara", age: 27, salary: 8500, department: "HR", active: true },
  { id: 3, name: "Ali", age: 20, salary: 4500, department: "IT", active: false },
  { id: 4, name: "Mona", age: 30, salary: 10000, department: "Finance", active: true },
  { id: 5, name: "Omar", age: 24, salary: 7000, department: "Marketing", active: false },
  { id: 6, name: "Youssef", age: 29, salary: 12000, department: "IT", active: true }
];

const names = employees.map(e => e.name);
const salaries = employees.map(e => e.salary);

for (let i in employees) console.log(i);

const welcome = name => "Welcome " + name;

const employee = employees[0];
const { name, salary } = employee;

for (let i = 0; i < employees.length; i++) console.log(employees[i].name);

const newEmployee = { ...employee, country: "Egypt" };

employees.forEach(e => console.log(e.name));

const salaryAbove7000 = employees.filter(e => e.salary > 7000);

for (let emp of employees) console.log(emp.name);

const nameDept = employees.map(e => e.name + " (" + e.department + ")");

const itEmployees = employees.filter(e => e.department === "IT");

const increased = employees.map(e => {
  return { ...e, salary: e.salary + 1000 };
});

for (let i = 0; i < employees.length; i++) {
  if (employees[i].active) console.log(employees[i]);
}

const firstHighSalary = employees.find(e => e.salary > 9000);

const activeEmployees = employees.filter(e => e.active);

const firstHR = employees.find(e => e.department === "HR");

const ageBelow25 = employees.filter(e => e.age < 25);

console.log(employee.name + " works in " + employee.department + " and earns " + employee.salary);

const itHighSalary = employees.filter(e => e.department === "IT" && e.salary > 5000);

const firstInactive = employees.find(e => !e.active);

const notFound = employees.find(e => e.id === 100);

const activeNames = employees.filter(e => e.active).map(e => e.name);

const itNames = employees.filter(e => e.department === "IT").map(e => e.name);

const highSalaryNames = employees.filter(e => e.salary > 7000).map(e => e.name);

const bonuses = employees.map(e => ({ employee: e.name, bonus: e.salary * 0.1 }));

const firstLetters = employees.map(e => e.name[0]);

const numbers = [5,12,8,20,15,30,3,40];

const doubled = numbers.map(n => n * 2);

const greaterThan10 = numbers.filter(n => n > 10);

numbers.forEach(n => console.log(n));

const firstAbove25 = numbers.find(n => n > 25);

const numberStrings = numbers.map(n => "Number is " + n);

const product = { id:1, title:"Laptop", price:25000, category:"Electronics" };

for (let key in product) console.log(product[key]);

for (let key in product) console.log(key);

const newProduct = { ...product, stock: 15 };

const { id, title, price, category } = product;

function dashboard() {
  console.log("Employee Names :");
  employees.forEach(e => console.log(e.name));

  console.log("Total Employees :", employees.length);

  console.log("Highest Salary :", Math.max(...employees.map(e => e.salary)));

  console.log("Active Employees :", employees.filter(e => e.active).length);

  console.log("IT Employees :", employees.filter(e => e.department === "IT").length);

  console.log("Inactive Employees :", employees.filter(e => !e.active).length);

  console.log("First HR Employee :", employees.find(e => e.department === "HR")?.name);
}

dashboard();

const totalSalaries = employees.reduce((sum, e) => sum + e.salary, 0);

const highestSalary = employees.reduce((max, e) => {
  return e.salary > max ? e.salary : max;
}, 0);

const avgSalaries = totalSalaries / employees.length;

const activeCount = employees.reduce((count, e) => {
  return e.active ? count + 1 : count;
}, 0);*/

/*async function getPosts() {
  let response = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (response.ok) {
    let responseData = await response.json();
    console.log(responseData);
  } else {
    console.error("Something wrong");
  }
}

getPosts();*/
/*let postsDiv = document.querySelector('.posts');

function displayContent(postsArray) {
  let contentContainer = '';

  for (const post of postsArray) {
    let { id, title, body } = post;

 contentContainer += `
      <div class="card">
<div class="card-body">
          <h4 class="card-title">${title}</h4>
          
        </div>
 <span>Post ID: ${id}</span>
      </div>
    `;
  }

  postsDiv.innerHTML = contentContainer;
}

async function getPosts() {
  try {
 let response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'GET'
    });

    let responseData = await response.json();
 displayContent(responseData);
  } catch (error) {
console.error(`An Error: ${error}`);
  }
}

getPosts();*/





let productName = document .getElementById('productname');
let productPrice = document .getElementById('productprice');
let productCategory = document.getElementById('productcategory');
let productDesc = document .getElementById('productdesc');
let submitBtn = document .getElementById('submitbtn');
let dataPro = JSON.pares(localStorage.getItem('product')) || [] ;
submitBtn.onclick = function() {
    if (productName.value !== '' && productPrice.value !== '') {
 let newPro = {
    name: productName.value,
 price: productPrice.value,
     category: productCategory.value,
      desc: productDesc.value,
        };
        
    dataPro.push(newPro);
   localStorage.setItem('products', JSON.stringify(dataPro));
   clearData();
    }
};

function clearData() {
    productName.value = '';
  productPrice.value = '';
   productCategory.value = '';
    productDesc.value = '';
}
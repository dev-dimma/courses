//My Understanding
//A value is the smallest unit of information in a program and a variable is a container for that value for easy identification, retrieval and use.

//Variable declaration : creating a variable without a value
let myName;
let myAge;
let myBirthYear;
let myFavoriteHuman;

//Variable Initialization: giving the initially created variable it's first value.Best done with declaration at same time
myName = "Dimma";
myAge = 24;
myBirthYear = 2002;
myFavoriteHuman = "My Man";

//Variable Reassignment: changing the value of the initialized variable to another value
myName = "Godwin";
myAge = 34;
myBirthYear = 1992;
console.log(myName, myAge, myBirthYear, myFavoriteHuman);

//Values & Variables Practice With Other Concepts
const firstButton = document.querySelector("#first-button");
const firstHeading = document.querySelector("#first-heading");

console.log(firstButton, firstHeading);

let count = 1;

function clickCounter() {
  firstButton.textContent = "Try again 💪";
  firstHeading.textContent = `${count} clicks so far`;

  count++;
}

firstButton.addEventListener("click", clickCounter);

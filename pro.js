// profile.js - my profile card
const firstName = "Tornike";
const homeCity = "Chkhorotsku";
const favoriteLanguage = "JavaScript";

let age = 55;
let sessionsDone = 1;
let isOpenToWork = false;

console.log(`Hi, I am ${firstName}.`);
console.log(`Before: sessionsDone = ${sessionsDone}`);

// change the value of the variable
sessionsDone = sessionsDone + 1; 

console.log(`After: sessionsDone = ${sessionsDone}`);

console.log(`I am ${firstName} from ${homeCity}. My favorite programming language is ${favoriteLanguage}. I am ${age} years old. Sessions done: ${sessionsDone}, Open to work: ${isOpenToWork}.`
);
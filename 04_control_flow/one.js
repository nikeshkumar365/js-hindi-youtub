// if 
const isUserloggedIn = true
const temperature = 41

// if (temperature === 41) {
//console.log("less than 50");
//} else {
//console.log("temperature is grater than 50");

//}
//console.log("Execute");
//<, >, <=, >=, ==, !=, ===

// ++++++++++++ scope +++++++++++++++

//const score = 200

//if (score > 100){
   // var power = "fly"
    //console.log(`User power: ${power}`);
//}

//console.log(`User power: ${power}`);

const balance = 1000

//if(balance > 500) console.log("test"),console.log("test2");

/*if (balance > 500) {
    console.log("less than 500");
} else if (balance < 750){
console.log("less than 750");

} else if (balance < 900) {
    console.log("less than 750");
} else {
    console.log("less than 1200");
} */

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard && 2==3) {  // all conditions must be true then execute
    console.log("Allow to buy course");
}

if (loggedInFromGoogle || loggedInFromEmail) { // if one condition is true code can execute
    console.log("user logged in")
}
 
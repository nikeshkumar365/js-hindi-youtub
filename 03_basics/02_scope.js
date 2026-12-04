// var c = 100

// {} // curly braces create a new scope
let a = 200
if (true) {
  let a = 10
  const b = 20
  console.log("INNER: ", a); // 10 because a is re-declared in the if block
  //  var c = 30      // var is function scoped so it will be accessible outside the if block
}


//console.log(a);
// console.log( a);
// console.log( b);
// console.log( c);


// nested function 

function one() {
  const username = "nikesh kumar"

  function two() {
    const website = "www.google.com"
    console.log(username);
  }
  // console.log(website); // website is not accessible here because it is defined in the inner function

  two()
}

// one()

if (true) {
  const username = "nikesh kumar"
  if (username === "nikesh kumar") {
    const website = "www.google.com"
    console.log(username + " " + website);
  }
 // console.log(website);
}

// console.log(username); // username is not accessible here because it is defined in the if block


// ++++++++++++++++++ intersting ++++++++++++++++
console.log(addone(10)) 

function addone(num) {
  return num + 1
}

addTwo(10) // this will throw an error because addTwo is a function expression and it is not hoisted
const addTwo = function(num) {
  return num + 2
}


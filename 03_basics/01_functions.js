function sayMyName(){
    console.log("n");
    console.log("i");
    console.log("k");
    console.log("e");
    console.log("s");
    console.log("h");
}

// sayMyName()

/*function addTwoNumbers(num1, num2){   // num 1, num 2 are parameters
    console.log(num1 + num2);
} */

    function addTwoNumbers(num1, num2){
       // let result = num1 + num2
        // return result
          // console.log("hello") // this will not be executed because return statement is above it
          return num1 + num2
    }

const result = addTwoNumbers(2,null)    // 2, null are arguments

// console.log("result:", result);  // undefined because function does not return anything  

function loginUserMessage(username = "Guest"){
    if(!username){        // !username is also a valid way to check if username is undefined
        console.log("Please enter a username");
        return;
    }
    return `${username} just logged in`
}

// console.log(loginUserMessage("nikesh"))  // nikesh just logged in
// console.log(loginUserMessage("nexa"))  // Please enter a username


function calculateCartPrice(val1, val2,...num1){   // ...num1 is rest parameter which allows us to pass any number of arguments to the function
     // [100, 200, 300, 400, 500] because rest parameter collects all the arguments into an array
      return num1             // val1, val2 are normal parameters which will take the first two arguments passed to the function and the rest parameter will take the rest of the arguments
}

console.log(calculateCartPrice(100, 200, 300, 400, 500)); // 100 because only the first argument is taken into account


const user = {
    username: "nikesh",
    price: 100,
}

function handleObject(anyObject){
console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`);
}

// handleObject(user)  // Username is nikesh and price is 100
handleObject({
    username: "nexa",
    price: 200
})

const myNewArray = [1, 2, 3, 4, 5]

function returnSecondValue(getArray){
    return getArray[1]   // returns the second value of the array
}

// console.log(returnSecondValue(myNewArray));  // 2
console.log(returnSecondValue([1, 2, 3, 4, 5]));  // 2
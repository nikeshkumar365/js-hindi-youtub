const user = {
    username: "nikesh",
    price: 1000,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this);
    }


}

// user.welcomeMessage()
// user.username = "nexa"
// user.welcomeMessage()


// console.log(this);

/*function love() {
    let username = "nikesh"
    console.log(this.user);
}

love() */

/*const love = function () {
    let username = "nikesh"
    console.log(this.username);
} */

const love =  () => {
    let username = "nikesh"
    console.log(this);
}

// love()

/*const addTwo = (num1, num2) => {
    return num1 + num2
}*/

//const addTwo = (num1, num2) =>  (num1 + num2) // implicit return

const addTwo = (num1, num2) =>  ({username: "nikesh"})

console.log(addTwo(10, 20))

// cconst myArray = [1, 2, 3, 4, 5]

// myArray.forEach()
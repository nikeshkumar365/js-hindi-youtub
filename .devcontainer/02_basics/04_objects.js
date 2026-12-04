//const tinderUser = new Object()
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "nikesh"
tinderUser.isLoggedIn = false
tinderUser.age = 18
tinderUser.email = "nikeshkumar23021@gmail.com"


 console.log(tinderUser);

const regularUser = {
    email: "regularuser@gmail.com",
    fullname: {
        userfullname: {
            firstname: "nikesh",
            lastname: "kumar"
        }
    }

}

// console.log(regularUser.fullname);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "c", 4: "d"}

// const obj3 = {obj1, obj2}
// const obj3 = Object.assign({}, obj1, obj2) // merge two objects

const obj3 = {...obj1, ...obj2} // spread operator to merge two objects
// console.log(obj3);

const users = [
    {
        id: 1,
        email: "user1@gmail.com"
    },
    {
        id: 1,
        email: "user@gmail.com"
    },
    {
        id: 1,
        email: "user@gmail.com"
    }
]

users[1].email 
// console.log(tinderUser);

// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty('isLoggedIn'));


const course = {
    coursename: "js in hindi",
    price: 999,
    courseInstructor: "nikesh kumar",
}

// course.courseInstructor

const {courseInstructor: instructor} = course

// console.log(courseInstructor);
console.log(instructor);

// const navbar = ({company}) => {

// }                                 // de structuring in react js

// navbar(company = "nikesh")

/*{
    "name": "nikesh",
    "coursename": "js in hindi",       // JSON IN JAVASCRIPT
    "price": "free"
}*/

[
    {},
    {},
    {}
]
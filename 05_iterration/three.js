// for of

// ["", "", ""]
// [{}, {}, {}]

const arr = [1, 2, 3, 4, 5]

for (const value of arr) {
    console.log(value);
}

const greetings = "nikesh kumar!"
for(const greet of greetings) {
  //  console.log(`each char is ${greet}`);
}

// Maps

const map = new Map()
map.set('In', "India")
map.set('Us', "United States")

// console.log(map);

for (const [key, value] of map) {
    console.log(`key is ${key} ':-' and value is ${value}`);
}

const myObject = {
    'game1' : 'cricket',
    'game2' : 'football',
    'game3' : 'hockey'
}


// for (const [key, value] of Object.entries(myObject)) {
//     console.log(`key is ${key} ':-' and value is ${value}`);
// }


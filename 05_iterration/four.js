const myObject = {
    js: 'javascript',
    py: 'python',
    rb: 'ruby'
}

for (const key in myObject) {
    console.log(`${key} shortcut is for ${myObject[key]}`);
}

const programming = ['js', 'py', 'rb']

for (const key in programming) {
   //  console.log(`index is ${key} and value is ${programming[key]}`);
}

// const map = new Map()
// map.set('In', "India")
// map.set('Us', "United States")

// for (const key in map) {
//    console.log(key);
//     }

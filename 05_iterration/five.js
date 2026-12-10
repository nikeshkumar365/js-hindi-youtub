// const coding = ['js', 'py', 'rb']

// coding.forEach( function (item) {
//     console.log(`value is ${item}`);
// })

// coding.forEach( (item) => {
//     console.log(`value is ${item}`);
// })

// function printMe(item) {
//     console.log(`value is ${item}`);
// }

// coding.forEach(printMe)

// coding.forEach( (item, index, arr) => {
//     console.log(`value is ${item} and index is ${index} and array is ${arr}`);
// })

const myCoding = [
    {
        languageName: 'javascript',
        languageFileName: 'js'
    },
    {
        languageName: 'python',
        languageFileName: 'py'  
    },
    {
        languageName: 'ruby',
        languageFileName: 'rb'
    }
]

myCoding.forEach( (item) => {

    console.log(item.languageName);
})
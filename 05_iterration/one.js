// for

for (let i = 0; i <= 15; i++) {
    const element = i;
  if (element ==5) {
   // console.log('5 is the best number');
  }
  //console.log(element);
}

// console.log(element); // ReferenceError: element is not defined

for (let i = 1; i <= 10; i++) {
   // console.log(`Outer loop value: ${i}`);
    for (let j = 1; j <= 10; j++) {
       // console.log(`Inner loop value: ${j} and outer loop value: ${i}`);
      // console.log(i + '*' + j + '=' + i * j);
    }
}

let myArray = [1, 2, 3, 4, 5];
console.log(myArray.length);
for (let i = 0; i < myArray.length; i++) {
    const element = myArray[i]; 
   // console.log(element);
}


// break and continue

/* for (let i = 0; i <= 10; i++) {

    if (i == 5) {
        console.log(`detected 5`);
        break;
    }
   console.log(`value of i is ${i}`);
} */

for (let i = 0; i <= 10; i++) {

    if (i == 5) {
        console.log(`detected 5`);
        continue
    }
   console.log(`value of i is ${i}`);
}


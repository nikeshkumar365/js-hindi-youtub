// Immediately Invoked Function Expression (IIFE)

(function love() {
    console.log(`DB CONNECTED`);
})();  // global solution ke pollution ko hatane ke liye IIFE ka use kiya jata hai. IIFE ke andar jo bhi variable ya function define hoga wo global scope me accessible nahi hoga.
      // ; is used to avoid automatic semicolon insertion (ASI) issues when the previous line does not end with a semicolon.

      ( (name) => {
        console.log(`DB CONNECTED TWO ${name}`);
      } )('nikesh')
//! Sync task
//Step 1 -this is blocking, must be done asap
console.log("1. wow, really cool");

//! Macro Task
//Step TBD - you go to worker thread to complete
setTimeout(() => console.log("2. short timeout lol"), 0);

//! Micro Task
//Step TBD - you go to worker thread to complete
Promise.resolve().then(() => console.log("3. what is a promise???"));

//! Sync task
//Step 2 - this is blocking, must be done asap
console.log("4. wow, also really cool lol");
//Step 3 - the micro tasks callback gets executed
//Step 4 - the macro tasks gets executed

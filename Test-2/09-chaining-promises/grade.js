"use strict";
/**
 * poggie "promises" to grade your stuff
 * @param {Object} assignment
 * @returns
 */
function poggieMustGrade(assignment) {
  return new Promise(function (resolve, reject) {
    //set a deadline (monday)
    const deadline = new Date("2025-11-15");

    //simulate a wait period of 2 days (but in ms)
    setTimeout(() => {
      const today = new Date();
      const feedback = {
        grade: 0.8,
        comment: "Good work!!! plz dont replace urself with AI lol",
      };

      if (today <= deadline) {
        //on time === poggie fulfilled her duty as a teacher
        resolve(feedback);
      } else {
        // not on time === poggie sucks eggs
        reject(
          "Poggie slept thru her deadline (or did her nails this weekend)"
        );
      }
    }, 2000); //2000 ms = 2 s = 2 days
  });
}

/**
 * poggie "promises" to grade your stuff (modern equitant to above)
 * @param {Object} assignment
 * @returns
 */
async function betterPoggieMustGrade(assignment) {
  //set a deadline (monday)
  const deadline = new Date("2025-11-15");

  //TODO - configure 2 day simulation
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const today = new Date(); //14 (As of time created)
  const feedback = {
    grade: 0.8,
    comment: "Good work!!! plz dont replace urself with AI lol",
  };

  if (today <= deadline) {
    //on time === poggie fulfilled her duty as a teacher
    return feedback;
  } else {
    // not on time === poggie sucks eggs
    throw new Error(
      "Poggie slept thru her deadline (or did her nails this weekend)"
    );
  }
}

/**
 * Simulate a student checking Lea
 * @param {Object} feedback
 */
function checkGrade(feedback) {
  console.log(`Grade Summary: ${feedback.grade}`);
  console.log();
  console.log(`Poggie has left this commentL ${feedback.comment}`);
}

//? Older Approach
poggieMustGrade({
  title: "The Shop",
  content: "some really cool code",
})
  .then((feedback) => checkGrade(feedback)) //resolve callback
  .catch((error) => console.error(error)); //reject callback

//? Modern Approach
async function main() {
  try {
    //NOTE: WAIT CAN ONLY BE USED INSIDE ASYNC
    const feedback = await betterPoggieMustGrade({
      title: "The Shop",
      content: "some really cool code",
    });
    checkGrade(feedback);
  } catch (error) {
    console.log(error);
  }
}

main();

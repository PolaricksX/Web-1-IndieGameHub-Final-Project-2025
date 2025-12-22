"use strict"; //start using in all your js files

//? GOAL: dynamically create images
const guys = [
  "https://www.theglobeandmail.com/resizer/v2/QZ6FLHQFAZAVPG4S6F5DYHDZZY?auth=a0e3f2d9d3e2a1ea093d6486d8d7549dae1bbc6dc5743c8d638c3c3b643a9895&width=1200&height=900&quality=80&smart=true", // Jeff
  "https://media.newyorker.com/photos/59095bb86552fa0be682d9d0/master/w_2560%2Cc_limit/Monkey-Selfie.jpg", // Walter
  "https://i.pinimg.com/736x/a9/ad/01/a9ad01860ccc93852d28ca2c97eb8be4.jpg", // Archibald
  "https://i0.wp.com/www.sciencenews.org/wp-content/uploads/2025/05/051625_fk_capuchins_main.jpg", // Susan
  "https://images.stockcake.com/public/9/0/0/900ca585-62ce-44f5-8345-85faaa60a0b0_large/amused-monkey-face-stockcake.jpg", // Daniel
  "https://www.finestglasses.com/imageserver/UploadFiles/2011/5/2/bbcf703ae39842d4b3f85df8eb94d20c.jpg", // Evil Daniel
  "https://preview.redd.it/the-original-image-of-the-monkey-thinking-meme-v0-vewwqeyihbaf1.jpeg?width=687&auto=webp&s=374abdf72ca4ca0a908950c581772884691ed42b", // Bella
  "https://i1.sndcdn.com/artworks-ylHnJUsVLWkG6j35-ZT0aKg-t500x500.jpg", // Max
  "https://pbs.twimg.com/media/GEuO9QfXIAAQwXb.jpg:large", // Coco
];

guys.forEach((src) => {
  //Step 1: create an element (similar to .createElement)
  const img = $("<img>")
    .attr("data-src", src)
    .addClass("coolGuy")
    .attr("alt", "cool guy");
  //Step 2: append an element
  $("body").append(img);
});

//? GOAL: lazy load images
//*step 0: get the images we wanna load
const images = $("img");

//*Step 0.5: create an options object
const options = {
  //threshold: 0.3 //Trigger at 30% visibility
  threshold: [0, 0.3, 1], //trigger in increments 0%, 30%, 100%
};

//*step 1: create an Intersection Observer
//entries === all the entries that we are observing (array)
//observe === the instance of our guy itself
const observer = new IntersectionObserver((entries, observe) => {
  //*step 3: - make callback
  //runs whenever the visibility of an observed element changed
  entries.forEach((entry) => {
    if (entry.intersectionRatio >= 0.3) {
      //🛜 simulate bad wifi
      //setTimeout(() => {
      //if we are intersection with the viewport, its time to load the image
      const dataSrc = $(entry.target).data("src");
      $(entry.target).attr("src", dataSrc).addClass("loaded");
      //c.attr("src", dataSrc).addClass("loaded");
      //stop observing once our link is loaded
      //observe.unobserve(entry.target);
      //}, 2500); //🛜 simulate bad wifi for 2.5s
    }
    if (entry.intersectionRatio < 0.3) {
      $(entry.target).removeClass("loaded");
    }
  });
}, options);

//*step 2: tells the observer to observe
images.each(function () {
  observer.observe(this);
});

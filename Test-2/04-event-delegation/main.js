//*inefficient example - turn the text red when clicked
// $("li").on("click", function () {
//   $(this).css("color", "red");
// });

//* good example - using "even delegation"
// $("#itemList").on("click", function (event) {
//   if (event.target.tagName === "LI") {
//! tag names must be in caps
//     event.target.style.color = "red";
//   }
// });

//* even gooder example - using "even delegation"
$("#itemList").on("click", "li", function (event) {
  $(this).css("color", "red");
});

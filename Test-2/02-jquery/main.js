$("p").hide(); //hide elements dynamically
$("p").show(); //show elements dynamically
$("p").text("oooooOOOOoOOOOoooo wow").html("<b>OwO</b>"); //chaining is cool

$("img").attr(
  "src",
  "https://preview.redd.it/why-is-larry-so-evil-v0-tsrsu7d774hf1.jpeg?width=950&auto=webp&s=a2eccad60ff7376194e99ae9762cf427123c1cba"
);
$("img").css("border", "5px dashed red"); //change the style dynamically
$("img").addClass("active"); //TODO - make this class lol
//{} - list of css attributes
// 1000 - the time in ms it takes to execute the animation
$("img").animate(
  {
    width: "100px",
    opacity: 0.5,
  },
  1500
);
//expands to ultimate power larry
$("img").on("click", () => {
  $("img").animate(
    {
      width: "500px",
      opacity: 1,
    },
    5000
  );
});

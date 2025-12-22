const divs = document.querySelectorAll("div");
const body = document.querySelector("body");

divs.forEach((div) => {
  div.addEventListener(
    "click",
    () => {
      console.log(div.className);
    },
    {
      capture: true, //notice me
    }
  );
});

body.addEventListener(
  "click",
  () => {
    console.log(body.tagName);
  },
  {
    capture: true, //log: outside => in
  }
);

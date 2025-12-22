//Step1  1 - Create a request object
const xhttp = new XMLHttpRequest();

//Step 2 - set up the request (GET)
const url = "www.rugrats.com";
xhttp.open("GET", url, true); //true ~ async enabled

//Step 3 - define what should  happen when the request finishes
xhttp.onload = () => {
  let items = xhttp.response;
  console.log(items); //print out the response content
  //TODO - display stuff
};

//step 4 - send the request
xhttp.send();

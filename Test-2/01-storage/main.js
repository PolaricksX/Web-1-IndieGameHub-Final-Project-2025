//lets set some data
localStorage.setItem("theme", "dark");
localStorage.setItem("username", "chonky_the_fish");

//let's retrieve some data
const username = localStorage.getItem("username");
console.log(username);

//lets remove some data
localStorage.removeItem("username"); //find item by key

//clear all the data
localStorage.clear();

const cart = {
  cart_id: "62",
  cartItems: [
    {
      itemNo: "40462150",
      quantity: 1,
      type: "ART",
      name: "NUMRERAD",
      pricePerItemGA: 699,
    },
  ],
};

//store our cart object
localStorage.setItem("cart-data-ca", JSON.stringify(cart)); //converts to string

//retrieve our cart object
const storedCart = JSON.parse(localStorage.getItem("cart-data-ca"));
console.log(storedCart.cartItems[0]);

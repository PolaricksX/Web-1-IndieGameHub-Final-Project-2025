function displayPokemon(pokemon){
    return `<div>lil guy</div>`
}

//Step 1:
fetch("https://pokeapi.co/api/v2/pokemon/mudkip")
  //Step 2:
  .then((response) => {
    if (!response.ok) {
      throw new Error("What is this trash lol: ", response);
    }
    return response.json(); //give me the response json pls
  })
  //Step 3:
  .then((pokemon) => console.log(pokemon))
  .catch((error) => console.error(error));

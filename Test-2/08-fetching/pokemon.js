"use strict";
//! Never in JSON => functions, dates, undefined
const mudkip = {
  abilities: [
    {
      ability: {
        name: "torrent",
        url: "https://pokeapi.co/api/v2/ability/67/",
      },
      is_hidden: false,
      slot: 1,
    },
    {
      ability: {
        name: "damp",
        url: "https://pokeapi.co/api/v2/ability/6/",
      },
      is_hidden: true,
      slot: undefined, //invalid JSON type
    },
  ],
  speak() {
    console.log("mudkip 😐");
  },
};

mudkip.abilities.forEach((ability) => console.log(ability.ability.name));

const jsonPoke = JSON.stringify(mudkip);
console.log(jsonPoke);

const processedPoke = JSON.parse(jsonPoke);
console.log(processedPoke);
mudkip.speak();

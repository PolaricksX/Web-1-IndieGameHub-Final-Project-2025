const guys = [
  {
    src: "https://www.theglobeandmail.com/resizer/v2/QZ6FLHQFAZAVPG4S6F5DYHDZZY?auth=a0e3f2d9d3e2a1ea093d6486d8d7549dae1bbc6dc5743c8d638c3c3b643a9895&width=1200&height=900&quality=80&smart=true",
    name: "Jeff",
    age: 42,
    species: "Sauce Monkey",
  },
  {
    src: "https://media.newyorker.com/photos/59095bb86552fa0be682d9d0/master/w_2560%2Cc_limit/Monkey-Selfie.jpg",
    name: "Walter",
    age: 36,
    species: "Friendly Monkey",
  },
  {
    src: "https://i.pinimg.com/736x/a9/ad/01/a9ad01860ccc93852d28ca2c97eb8be4.jpg",
    name: "Archibald",
    age: 290,
    Species: "Old Monkey",
  },
  {
    src: "https://i0.wp.com/www.sciencenews.org/wp-content/uploads/2025/05/051625_fk_capuchins_main.jpg",
    name: "Susan",
    age: 24,
    Species: "Capuchin Monkey",
  },
  {
    src: "https://images.stockcake.com/public/9/0/0/900ca585-62ce-44f5-8345-85faaa60a0b0_large/amused-monkey-face-stockcake.jpg",
    name: "Daniel",
    age: 19,
  },
  {
    src: "https://www.finestglasses.com/imageserver/UploadFiles/2011/5/2/bbcf703ae39842d4b3f85df8eb94d20c.jpg",
    name: "Evil Daniel",
    age: 91,
  },
  {
    src: "https://preview.redd.it/the-original-image-of-the-monkey-thinking-meme-v0-vewwqeyihbaf1.jpeg?width=687&auto=webp&s=374abdf72ca4ca0a908950c581772884691ed42b",
    name: "Bella",
    age: 27,
  },
  {
    src: "https://i1.sndcdn.com/artworks-ylHnJUsVLWkG6j35-ZT0aKg-t500x500.jpg",
    name: "Max",
    age: 33,
  },
  {
    src: "https://pbs.twimg.com/media/GEuO9QfXIAAQwXb.jpg:large",
    name: "Coco",
    age: 45,
  },
];

const renderItem = (item) => {
  const section = $("<section></section>");
  section.append(`<h2>${item.name}</h2>`);
  // TODO - move width to css later lol
  section.append(`<img src="${item.src}" alt="${item.name}" width=300/>`);
  $("body").append(section);
};

const catagorizeItem = (groups, item) => {
  //sort item into the proper group

  //Case 1: if the species is not yet a category
  if (groups[item.species]) {
    groups[item.species] = [];
  }

  //Case 2: if the species is a category already
  groups[item.species].push(item);
};

const sortByAgeDescending = (a, b) => b.age - a.age;
const sortByAgeAscending = (a, b) => a.age - b.age;
const getOldest = (item) => item.age > 40;

//Monday
//guys.filter(getOldest).sort(sortByAgeDescending).map(renderItem);

//Wednesday
const catagorized = guys.reduce(catagorizeItem, {});
console.log(catagorized);

// fetch('https://rickandmortyapi.com/api/character?page=1')
// .then(res => res.json())
// .then(data => {
//     const p = document.createElement('p')
//     p.textContent = data.results[0].name + ": " + data.results[0].location.name
//     document.body.append(p)
//     console.log(data);
// } )

// ****************************

// fetch('https://rickandmortyapi.com/api/character?page=1')
// .then(res => res.json())
// .then(data => {
//     data.results.map(el => {
//         const p = document.createElement('p')
//         p.textContent = el.id + ". " + el.name + ": " + el.location.name
//         document.body.append(p)
//     })
// } )

// ****************************

// async function getCharacters() {
//   const res = await fetch("https://rickandmortyapi.com/api/character?page=1");
//   const data = await res.json();
//   data.results.map((el) => {
//     const p = document.createElement("p");
//     p.textContent = el.id + ". " + el.name + ": " + el.location.name;
//     document.body.append(p);
//   });
// }

const gridContainer = document.querySelector(".grid-container");

async function getCharacters() {
  const res = await fetch("https://rickandmortyapi.com/api/character?page=1");
  const data = await res.json();
  data.results.map((el) => {
    const card = document.createElement("div");

    const heading = document.createElement("h2");
    heading.textContent = el.name + " from " + el.location.name;
    const img = document.createElement("img");
    img.src = el.image
    const p = document.createElement("p");
    p.textContent = 'Species: ' + el.species + '. Status: ' + el.status;
    card.append(heading, img, p)
    gridContainer.append(card)
  });
}

getCharacters();

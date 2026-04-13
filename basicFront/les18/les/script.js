const gridContainer = document.querySelector(".grid-container");
const loader = document.querySelector(".loader");

// ! async / await
// async function getProducts() {
//   try {
//     const res = await fetch("https://fakestoreapi.com/products");

//     if (!res.ok) {
//       throw new Error(
//         `ERR: status:${res.status} ${res.statusText ? res.statusText : ""}`,
//       );
//     }

//     const data = await res.json();
//     data.map((el) => {
//       const card = document.createElement("div");
//       const h2 = document.createElement("h2");
//       h2.textContent = el.title;

//       const img = document.createElement("img");
//       img.src = el.image;

//       const p = document.createElement("p");
//       p.textContent = el.description;

//       const price = document.createElement("p");
//       price.textContent = "Price: " + el.price + "€";

//       card.append(h2, price, img, p);
//       gridContainer.append(card);
//     });
//   } catch (error) {
//     console.error(error.message);
//     const message = document.createElement('h3')
//     message.textContent = error.message
//     message.style.color = 'red'
//     document.body.append(message);

//   }
// }

// setTimeout(() => {
//     getProducts();
// }, 1500)
//  getProducts();

// ! then / catch

function getProducts() {
  fetch("https://fakestoreapi.com/products")
    .then((res) => {
      if (!res.ok) {
        throw new Error(
          `ERR: status:${res.status} ${res.statusText ? res.statusText : ""}`,
        );
      }

      loader.classList.toggle("none");
      return res.json();
    })
    .then((data) => {
      data.map((el) => {
        const card = document.createElement("div");
        const h2 = document.createElement("h2");
        h2.textContent = el.title;

        const img = document.createElement("img");
        img.src = el.image;

        const p = document.createElement("p");
        p.textContent = el.description;

        const price = document.createElement("p");
        price.textContent = "Price: " + el.price + "€";

        card.append(h2, price, img, p);
        gridContainer.append(card);
      });
    })
    .catch((error) => {
      loader.classList.toggle("none");
      console.error(error.message);
      const message = document.createElement("h3");
      message.textContent = error.message;
      message.style.color = "red";
      document.body.append(message);
    });
}

getProducts();

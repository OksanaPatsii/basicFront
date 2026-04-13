const gridContainer = document.querySelector(".grid-container");
const loader = document.querySelector(".loader");
const formUpload = document.querySelector("#form-upload");

async function getProducts(value) {
  try {
    const res = await fetch("https://fakestoreapi.com/products?limit=" + value);

    if (!res.ok) {
      throw new Error(
        `ERR: status:${res.status} ${res.statusText ? res.statusText : ""}`,
      );
    }

    loader.classList.toggle("none");
    const data = await res.json();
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
  } catch (error) {
    loader.classList.toggle("none");
    console.error(error.message);
    const message = document.createElement('h3')
    message.textContent = error.message
    message.style.color = 'red'
    document.body.append(message);

  }
}

setTimeout(() => {
    getProducts(20)}, 800)

    formUpload.addEventListener('submit', (event) => {
        event.preventDefault()
        const limit = event.target.limit.value
        event.target.limit.value = ''

        const number = Number(limit)
        const isValid = Number.isInteger(number) && number >= 1 && number <= 20
        if(!isValid) {
            alert('⚠️ Your number must be from 1 to 20 ⚠️')
            return;
        }

        while (gridContainer.hasChildNodes()) {
            gridContainer.firstChild.remove()
        }
            loader.classList.toggle("none");
        getProducts(limit)

    })
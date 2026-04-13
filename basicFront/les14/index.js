// console.dir(document)
// console.dir(document.body)
// console.dir(document.body.children)
// console.dir(document.body.children[0])
// console.log(document.body.children[0].textContent)

document.body.children[0].textContent = "Funktionen & DOM-Methoden 🏡";

const h1 = (document.getElementById("heading").style.color = "orangered");

const p = document.getElementsByClassName("desc-info");
console.log(p);

p[0].style.color = "green";
p[0].style.color = "underline";
p[1].style.color = "blue";

const btnChange = document.getElementById("btn-change");
const btnCreate = document.getElementById("btn-create");
const btnPic = document.getElementById("btn-pic");

btnChange.addEventListener("click", () => {
  const h1 = document.getElementById("heading");
  h1.style.color = "darkblue";
  h1.style.fontSize = "40px";
  h1.style.fontStyle = "italic";
  h1.textContent = "Functions & DOM-Methoden 🏡";
});

btnCreate.addEventListener("click", () => {
  let newElement = document.createElement("h3");
  newElement.textContent = "Ich glaube, ich fange an, das DOM zu verstehen...";
  newElement.className = "dom-desc";
  document.body.append(newElement);
});

btnPic.addEventListener("click", () => {
  const pic = document.createElement("img");
  pic.src = "https://usemynotes.com/wp-content/uploads/2021/07/dom-in-js.jpg";
  document.body.append(pic);
});

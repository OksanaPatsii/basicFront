// function sum(a, b) {
//     return a + b;
// }

// sum(2, 3);

// console.log('anfang');

// setTimeout(() => {
// console.log('Drei Sekunden sind vergangen.');
// }, 3000)

// console.log('Ende');


// let count = 0;
// co('nst interval = setInterval(() => {
//     count ++
//     console.log(count + '. Tick');
// }, 2000)

// setTimeout(() => {
//     clearInterval(interval);
// }, 7000)


const btnChange = document.querySelector('#btn-change');
const dogImg = document.querySelector('#dog-img');



function getGog() {
    fetch('https://dog.ceo/api/breeds/image/random')
    .then((res) => res.json())
    .then((data) => {
        // const dogUrl = data.message;
        // const dogImg = document.createElement('img')
        // dogImg.src = dogUrl;
        // document.body.append(dogImg);

        dogImg.src = data.message;
    
    });
}

getGog();

btnChange.addEventListener('click', getGog)

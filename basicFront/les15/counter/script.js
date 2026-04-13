const h1 = document.querySelector('h1');
h1.textContent = 'DOM-Methoden-Praxis 🙋‍♀️';

const minus = document.querySelector('#btm-minus');
const plus = document.querySelector('#btm-plus');
const value = document.querySelector('#value');
let counter = 0;


const handlePlus = () => {
    counter++;
    value.textContent = counter;
}

const handleMinus = () => {
    counter--;
    value.textContent = counter;
}

plus.addEventListener('click', handlePlus);
minus.addEventListener('click', handleMinus)
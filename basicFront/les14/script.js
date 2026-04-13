function helloWorld() {
  console.log("hello world");
}

function greeting(word) {
  return "hello " + word + "!";
}

helloWorld();
greeting("everyone");

console.log(sum(22, 10));

function sum(a, b) {
  return a + b;
}

const sum2 = (a, b) => a + b;
console.log(sum2(33, 67));

const multiply = (a, b, c) => {
    const result = a * b *c
    return `${result} - Dies ist das Ergebnis der Multiplikation ${a}, ${b} und ${c}`
}

console.log(multiply(2,4,5));

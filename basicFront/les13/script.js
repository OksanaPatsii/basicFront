const person1 = {
  name: "Ron",
  lastname: "Weasley",
  age: 16,
  isAdult: false,
  siblings: ["Fred", "George", "Jinny"],
  animals: [
    {
      name: "Scabbers",
      kind: "Rat",
    },
    {
      name: "Pig",
      kind: "Owl",
    },
  ],
};

const person2 = {
  name: "Fred",
  lastname: "Weasley",
  age: 19,
  isAdult: true,
  siblings: ["Ron", "George", "Jinny"],
  animals: [],
};

const family = [person1, person2];
for (let i = 0; i < family.length; i++) {
  console.log(family[i].name);
}

for (let i = 0; i < family.length; i++) {
  family[i].age = family[i].age + 2;
}
console.log(family);

const person3 = {
  name: "Jinny",
  lastname: "Weasley",
  age: 15,
  isAdult: false,
  siblings: ["Ron", "George", "Fred"],
  animals: [],
};

family.push(person3);
console.log(family);

family[2].animals.push({
  name: "Barsik",
  kind: "cat",
});

console.log(family[2]);
console.log(family[2].animals);

for (let i = 0; i < family.length; i++) {
  for (let j = 0; j < family[i].siblings.length; j++) {
    family[i].siblings[j] = family[i].siblings[j].toUpperCase();
  }
}

const brothers = [
  { name: "Gandalf", height: 160, hasMagic: true, race: "maia", age: 2500 },
  { name: "Legolas", height: 170, hasMagic: true, race: "elf", age: 900 },
  { name: "Frodo", height: 60, hasMagic: false, race: "hobbit", age: 30 },
  { name: "Saruman", height: 155, hasMagic: true, race: "maia", age: 2000 },
  { name: "Aragorn", height: 160, hasMagic: false, race: "human", age: 120 },
  { name: "Sam", height: 63, hasMagic: false, race: "hobbit", age: 32 },
];

brothers.map((el) => console.log(el.name));

const brothersNames = brothers.map((hero) => hero.name);
console.log(brothersNames);

const brotherAges = brothers.map((brother) => brother.age);
console.log(brotherAges);

//const upperCaseNames = brothers.map((el) => (el.name = el.name.toUpperCase()));

const namePlusAge = brothers.map((el) => el.name + ": " + el.age);
console.log(namePlusAge);

const brothers1 = brothers.filter((el) => el.age > 100 && el.hasMagic === true);
console.log(brothers1);

const elfs = brothers.filter((el) => el.race === "maia");
console.log(elfs);

const elf = brothers.find((el) => el.race === "maia");
console.log(elf);

const shortBrothers = brothers.slice(1, 4);
console.log(brothers);
console.log(shortBrothers);

const lastTwoBrothers = brothers.slice(-2);
console.log(lastTwoBrothers);

const sumOfAges = brothers.reduce((acc, el) => acc + el.age, 0);
console.log(sumOfAges);

const longName =
  brothers
    .reduce((acc, el) => acc + el.name + ", ", "Brothers: ")
    .slice(0, -2) + ".";
console.log(longName);

console.log(brothers);

const result = brothers.slice(-2).map((el) => el.age).reduce((acc, el) => acc + el, 0);

console.log(result);

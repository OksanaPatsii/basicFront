const formGender = document.querySelector("#form-gender");
const contentGender = document.querySelector("#content-gender");


formGender.addEventListener("submit", async (event) => {
  event.preventDefault();
  const userName = event.target.userName.value;
  event.target.userName.value = "";

  const res = await fetch("https://api.genderize.io/?name=" + userName);
  const data = await res.json();

  const formattedName = data.name[0].toUpperCase() + data.name.slice(1).toLowerCase();
  const formattedNumber = Math.round(data.probability.toFixed(2) * 100)
  const formattedGender = data.gender === 'male' ? 'man' : 'woman'

  if(data.gender === null) {
    contentGender.textContent = 'No valid name to analyze 🙅‍♂️ try other name'
  } else {
    contentGender.textContent = `${formattedName} is ${formattedGender} ${formattedNumber}%`
  }
});

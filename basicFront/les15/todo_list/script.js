const form = document.querySelector("#form-todo");
const ul = document.querySelector("#list-todo");

const taskList = [];

function clearList() {
  while (ul.hasChildNodes()) {
    ul.firstChild.remove();
  }
}

const changeStatus = (event) => {
  if (event.target.style.textDecoration === "line-through") {
    event.target.style.textDecoration = "none";
  } else {
    event.target.style.textDecoration = "line-through";
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let task = {
    where: event.target.where.value.toLowerCase(),
    what: event.target.what.value.toLowerCase(),
  };

  event.target.where.value = "";
  event.target.what.value = "";

  let check = taskList.find(el => el.what === task.what && el.where === task.where)

  if(check) {
    alert("Eine solche Aufgabe existiert bereits.");
  } else {
      taskList.push(task);
      clearList();
    
      taskList.map((task) => {
        const li = document.createElement("li");
        li.textContent = `${task.what}: ${task.where}`;
        li.onclick = changeStatus;
        ul.append(li);
      });
  }
});

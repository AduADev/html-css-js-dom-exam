const text = document.querySelector(".text")
text.innerText = "TascTracker"
text.style.color = "lightgray"

const container = document.querySelector(".container")
console.dir(container)

const containerText = document.querySelector(".container__text")
containerText.innerText = "Задачи"
containerText.style.color = "orange"

const description = document.querySelector(".desc")
description.style.fontSize = "20px"
description.style.color = "yellow"


const input = document.querySelector(".input__tasck")
const list = document.querySelector(".list") 
const addBtn = document.querySelector(".btn__add") 


function addNewTask() {
  const textValue = input.value.trim();


  if (textValue === "") {
    alert("Пожалуйста, введите текст задачи!");
    return;
  }


  const li = document.createElement("li");
  li.className = "second__tasck"; 

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "list__checkbox";

  const p = document.createElement("p");
  p.className = "checkbox__desc";
  p.innerText = textValue;
  p.style.color = "yellow"; 

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "tasck__btn";
  deleteBtn.innerText = "Удалить";

  deleteBtn.style.color = "white";
  deleteBtn.style.background = "red";

  const doneBtn = document.createElement("button");
  doneBtn.className = "tasck__btn2";
  doneBtn.innerText = "Выполнено";

  doneBtn.style.color = "white";
  doneBtn.style.background = "blue";

  
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });


  doneBtn.addEventListener("click", () => {
    checkbox.checked = !checkbox.checked;
  });


  li.appendChild(checkbox);
  li.appendChild(p);
  li.appendChild(deleteBtn);
  li.appendChild(doneBtn);

  list.appendChild(li);


  input.value = "";
}


const checkboxDesc = document.querySelectorAll(".checkbox__desc")
checkboxDesc.forEach((text) => {
  text.style.color = "yellow"
})

const tasckButtton = document.querySelectorAll(".tasck__btn")
tasckButtton.forEach((btn) => {
  btn.style.color = "white"
  btn.style.background = "red"
  

  btn.addEventListener("click", (event) => {
    event.target.closest("li").remove();
  });
})

const tasckButtton2 = document.querySelectorAll(".tasck__btn2")
tasckButtton2.forEach((btn2) => {
  btn2.style.color = "white"
  btn2.style.background = "blue"
})

const doneButtons = document.querySelectorAll(".tasck__btn2");
doneButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const currentLi = event.target.closest("li");
    const checkbox = currentLi.querySelector(".list__checkbox");

    checkbox.checked = !checkbox.checked;
  });
});


addBtn.addEventListener("click", (event) => {
  event.preventDefault(); 
  addNewTask();
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault(); 
    addNewTask();
  }
});

const inputID = document.querySelector("#input-box");
const AddButton = document.querySelector(".add");
const listContainer = document.querySelector("#list-container");

AddButton.addEventListener("click", () => {
  if (inputID.value !== "") {
    const taskList = document.createElement("li");
    taskList.textContent = inputID.value;

    taskList.addEventListener("click", () => {
      taskList.classList.toggle("Completed");
    });

    const Deletebutton = document.createElement("button");
    Deletebutton.textContent = "Delete";

    taskList.appendChild(Deletebutton);

    Deletebutton.addEventListener("click", () => {
      taskList.remove();
    });

    listContainer.appendChild(taskList);

    inputID.value = "";
  }
});

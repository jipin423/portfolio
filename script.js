// Assigning the id to const variable
const userList = document.getElementById("userList");
const userInput = document.getElementById("userInput");
const userBtn = document.getElementById("userBtn");

// when user click the add task button ... this function will call the handleTask function
userBtn.addEventListener("click", function () {
  handleTask();
});

// if user click enter key call the handleTask function and prevent calling the function if user click other keys
userInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    handleTask();
  }
});

// function where we write every code for create, remove, mark as completed
function handleTask() {

   // remove the spaces from the first and last / starting and ending
  const userValue = userInput.value.trim();

  // giving a alert message if user try to add task without typing anything
  if (userValue === "") {
    alert("Please Type Anything .... !");
    return;
  }

  // checking from console to confirm it's working properly or not
  console.log("User Clicked !");
  console.log(userValue);

  // Create li 
  const li = document.createElement("li");
  li.className = "listItems";

  // Add the user typed value to li
  li.innerText = userValue;

  // Creating a button for the user to mark the completed task
  const completedBtn = document.createElement("button");
  completedBtn.id = "completedBtn";
  completedBtn.innerHTML = "✔";
  completedBtn.onclick = function () {
    if (li.style.textDecoration === "line-through") {
      li.style.textDecoration = "none";
      li.style.color = "black";
    } else {
      li.style.textDecoration = "line-through";
      li.style.color = "lightgrey";
    }
  };

  // Creating removing button to remove the li completely
  const removeBtn = document.createElement("button");
  removeBtn.id = "removeBtn";
  removeBtn.innerHTML = "❌";
  removeBtn.onclick = function () {
    li.remove();
  };

  // add the 2 buttons to li
  li.appendChild(completedBtn);
  li.appendChild(removeBtn);

  // adding the completed list to ul to display on screen
  userList.appendChild(li);

  // after doing everything ... removing every values from the input
  userInput.value = "";
}

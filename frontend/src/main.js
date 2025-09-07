import "./style.css";

import { renderTodoForm } from "./components/todoForm/todoForm";
import { renderTodoList } from "./components/todoList/todoList";

import JSConfetti from 'js-confetti';
const jsConfetti = new JSConfetti();

async function renderTodos() {
  const app = document.querySelector("#app");
  app.innerHTML = "";
  app.appendChild(renderTodoForm());
  app.appendChild(await renderTodoList());
}

// first render
renderTodos();

// listen for updates
document.addEventListener("todosUpdated", renderTodos);

document.addEventListener("todosUpdated", () => {
  jsConfetti.addConfetti();
});

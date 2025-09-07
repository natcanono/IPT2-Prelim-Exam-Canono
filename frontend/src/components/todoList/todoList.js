
import { getTodos, completeTodo } from '../../api/todoApi';

export async function renderTodoList() {
  const todos = await getTodos();
  const container = document.createElement('div');
  container.innerHTML = `
    <table border="1" cellpadding="8">
      <tr><th>Todo</th><th>Status</th><th>Action</th></tr>
      ${todos
        .map(
          (t) => `
          <tr>
            <td>${t.text}</td>
            <td>${t.completed ? "✅ Done" : "❌ Pending"}</td>
            <td>
              ${
                !t.completed
                  ? `<button data-id="${t.id}">Complete</button>`
                  : ""
              }
            </td>
          </tr>
        `
        )
        .join("")}
    </table>
  `;

  container.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await completeTodo(Number(btn.dataset.id));
      const event = new Event("todosUpdated");
      document.dispatchEvent(event);
    });
  });

  return container;
}

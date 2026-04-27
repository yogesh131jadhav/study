function submitForm(event) {
  event.preventDefault();
  const formValue = {
    task: document.getElementById('task').value,
    category: document.getElementById('category').value,
    catOther: document.getElementById('catOther').value
  };
  const todoList = JSON.parse(localStorage.getItem('todoList')) ?? [];
  todoList.push(formValue);
  localStorage.setItem('todoList', JSON.stringify(todoList));
  // This function kept intentionally separate as because we can easily reuse it
  updateList();
}

function updateList() {
  const todoList = JSON.parse(localStorage.getItem('todoList')) ?? [];
  let todoListArr = ``;
  todoList.forEach((todo, index) => {
    todoListArr = todoListArr + `
    <tr>
        <td>${++index}</td>
        ${Object.values(todo).map(val => `<td>${val}</td>`).join('')}
        <td>
          <button type="button" onclick='editTODO(${JSON.stringify(todo)})'>Edit</button>
          <button type="button" onclick='deleteTODO(${JSON.stringify(todo)})'>Delete</button>
        </td>
      </tr>
    `;
  });
  document.getElementById("tbodyListTodo").innerHTML = todoListArr;
}

function editTODO(todo) {
  console.log("Thank you for choosing edit option", todo);
}

function deleteTODO(todo) {
  console.log("Thank you for choosing delete option", todo);
}

updateList();

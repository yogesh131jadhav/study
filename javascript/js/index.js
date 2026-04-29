const pageRecCount = 5;
const currentIndex = 0;
let pageCount = 0;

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

function loadAndHighlightPagination(todoList) {
  pageCount = Math.ceil(todoList.length / pageRecCount);
  if(pageCount > 1) {
    const defaultTemplate = `
      <li class="page-item"><a class="page-link">Previous</a></li>
      ${[].constructor(pageCount).fill('').map((item, index) => `<li class="page-item ${currentIndex == index ? 'active' : ''}" onclick="changePage(${index})"><a class="page-link">${index + 1}</a></li>`).join("")}
      <li class="page-item"><a class="page-link">Next</a></li>
    `;
    document.getElementById('pagination').innerHTML = defaultTemplate;
  } else {
    document.getElementById('pagination').innerHTML = '';
  }
}

function updateList() {
  const todoList = JSON.parse(localStorage.getItem('todoList')) ?? [];
  /**
   * First we will load pagination
   */
  loadAndHighlightPagination(todoList);
  /**
   * Second we will load table data
   */
  let todoListArr = ``;
  if(todoList.length > 0) {
  todoList.forEach((todo, index) => {
    todoListArr = todoListArr + `
    <tr>
      <td>${++index}</td>
      ${Object.values(todo).map(val => `<td>${val}</td>`).join('')}
      <td>
        <button class="btn btn-primary" type="button" onclick='editTODO(${JSON.stringify(todo)})'>Edit</button>
        <button class="btn btn-danger" type="button" onclick='deleteTODO(${JSON.stringify(todo)})'>Delete</button>
      </td>
    </tr>`;
  });
  // let todoItem = document.createElement("tr");
  // let todoIn = document.createElement("td");
  // let todoTask = document.createElement("td");
  // let todoCat = document.createElement("td");
  // let todoCatOth = document.createElement("td");
  // let todoAct = document.createElement("td");
  // todoIn.textContent = "Index";
  // todoTask.textContent = "Task";
  // todoCat.textContent = "Cat";
  // todoCatOth.textContent = "Other";
  // todoAct.textContent = "Action";
  // todoItem.appendChild(todoIn);
  // todoItem.appendChild(todoTask);
  // todoItem.appendChild(todoCat);
  // todoItem.appendChild(todoCatOth);
  // todoItem.appendChild(todoAct);
  document.getElementById("tbodyListTodo").innerHTML = todoListArr;
  // document.getElementById("tbodyListTodo").appendChild(todoItem);
  } else {
    todoListArr = `
      <tr>
        <td colspan="5">No Record Found</td>
      </tr>
    `;
    document.getElementById("tbodyListTodo").innerHTML = todoListArr;
  }
}

function editTODO(todo) {
  console.log("Thank you for choosing edit option", todo);
}

function deleteTODO(todo) {
  console.log("Thank you for choosing delete option", todo);
}

function changePage(index) {
  console.log('===============', index);
}

updateList();

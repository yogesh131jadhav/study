const pageRecCount = 5;
let currentIndex = 0;
let pageCount = 0;

function submitForm(event) {
  event.preventDefault();
  const todoList = JSON.parse(localStorage.getItem('todoList')) ?? [];
  const formValue = {
    index: todoList?.length + 1,          //  This is index of newly added record so in future we can sort based on index or at the time of delete we can remove specific index record
    task: document.getElementById('task').value,
    category: document.getElementById('category').value,
    catOther: document.getElementById('catOther').value
  };
  clearForm();
  todoList.unshift(formValue);
  localStorage.setItem('todoList', JSON.stringify(todoList));
  // This function kept intentionally separate as because we can easily reuse it
  updateList();
}

function clearForm() {
  document.getElementById('task').value = '';
  document.getElementById('category').value = 'other';
  document.getElementById('catOther').value = '';
}

function loadAndHighlightPagination(todoList) {
  pageCount = Math.ceil(todoList.length / pageRecCount);
  if(pageCount > 1) {
    const defaultTemplate = `
      <li class="page-item"><a class="page-link">Previous</a></li>
      ${[].constructor(pageCount).fill('').map((item, index) => `
        <li class="page-item ${currentIndex == index ? 'active' : ''}" onclick="changePage(${index})">
          <a class="page-link">${index + 1}</a>
        </li>
      `).join("")}
      <li class="page-item"><a class="page-link">Next</a></li>
    `;
    document.getElementById('pagination').innerHTML = defaultTemplate;
  } else {
    document.getElementById('pagination').innerHTML = '';
  }
}

function updateList(startInd = 0, endIndex = 5) {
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
    todoList.slice(startInd, endIndex).forEach((todo, index) => {
      todoListArr = todoListArr + `
      <tr>
        <td>${++startInd}</td>
        ${Object.values(todo).map((val, index) => index == 0 ? `` : `<td>${val}</td>`).join('')}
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
  if(confirm(`Do you really want to delete ${todo.task} record?`)) {
    console.log("Thank you for choosing delete option", todo);
    const todoList = JSON.parse(localStorage.getItem('todoList')) ?? [];
    const updatedList = todoList.filter((data) => data.index != todo?.index);// todoList.splice((todo?.index - 1), 1);
    localStorage.setItem('todoList', JSON.stringify(updatedList.length ? updatedList : []));
    updateList();
  }
}

function changePage(index) {
  currentIndex = index;
  updateList((index * 5), (index * 5 + pageRecCount));
}

updateList();

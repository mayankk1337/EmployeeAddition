let employees = [];

function addEmployee() {
  const name = document.getElementById("name").value.trim();
  const profession = document.getElementById("profession").value.trim();
  const age = document.getElementById("age").value.trim();
  const message = document.getElementById("message");
  const list = document.getElementById("employeeList");

  if (!name || !profession || !age) {
    message.textContent =
      "Error: Please make sure all fields are filled before adding an employee!";
    message.className = "message error";
    return;
  }

  const employee = { name, profession, age };
  employees.push(employee);

  message.textContent = "Success: Employee Added!";
  message.className = "message success";

  document.getElementById("name").value = "";
  document.getElementById("profession").value = "";
  document.getElementById("age").value = "";

  renderEmployees();
}

function deleteEmployee(index) {
  employees.splice(index, 1);
  renderEmployees();
}

function renderEmployees() {
  const list = document.getElementById("employeeList");

  if (employees.length === 0) {
    list.innerHTML = "<p>You have 0 Employees.</p>";
    return;
  }

  list.innerHTML = employees.map(
    (emp, index) => `
      <div class="employee-item">
        <span>${index + 1}. Name: ${emp.name} | Profession: ${
      emp.profession
    } | Age: ${emp.age}</span>
        <button class="delete-btn" onclick="deleteEmployee(${index})">Delete User</button>
      </div>
    `
  );
}

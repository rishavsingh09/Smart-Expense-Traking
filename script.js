let expenseList = document.getElementById("expenseList");
let totalElement = document.getElementById("total");
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense() {
  let title = document.getElementById("title").value;
  let amount = document.getElementById("amount").value;
  let category = document.getElementById("category").value;

  if (title === "" || amount === "" || category === "") {
    alert("Please fill all fields");
    return;
  }

  let expense = {
    title: title,
    amount: Number(amount),
    category: category
  };

  expenses.push(expense);
  saveAndRender();

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("category").value = "";
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
  calculateTotal();
}

function renderExpenses() {
  expenseList.innerHTML = "";
  expenses.forEach((exp, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${exp.title} (${exp.category}) - ₹${exp.amount}
      <span onclick="deleteExpense(${index})">X</span>
    `;
    expenseList.appendChild(li);
  });
}

function calculateTotal() {
  let total = 0;
  expenses.forEach(exp => total += exp.amount);
  totalElement.textContent = total;
}

renderExpenses();
calculateTotal();

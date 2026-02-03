let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const list = document.getElementById("transactionList");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");
const filterEl = document.getElementById("filter");
const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

function addTransaction() {
    const desc = document.getElementById("desc").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (!desc || amount <= 0) {
        alert("Enter valid details");
        return;
    }

    transactions.push({ desc, amount, type });
    save();
    renderTransactions();
    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    save();
    renderTransactions();
}

function renderTransactions() {
    list.innerHTML = "";
    const filter = filterEl.value;

    transactions.forEach((t, index) => {
        if (filter !== "all" && t.type !== filter) return;

        const li = document.createElement("li");
        li.className = t.type;
        li.innerHTML = `
            ${t.desc} - ₹${t.amount}
            <button class="delete" onclick="deleteTransaction(${index})">X</button>
        `;
        list.appendChild(li);
    });

    updateTotals();
    drawChart();
}

function updateTotals() {
    let income = 0, expense = 0;

    transactions.forEach(t => {
        if (t.type === "income") income += t.amount;
        else expense += t.amount;
    });

    incomeEl.textContent = income;
    expenseEl.textContent = expense;
    balanceEl.textContent = income - expense;
}

function save() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

/* Simple Pie Chart */
function drawChart() {
    let income = 0, expense = 0;
    transactions.forEach(t => {
        t.type === "income" ? income += t.amount : expense += t.amount;
    });

    const total = income + expense;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (total === 0) return;

    const incomeAngle = (income / total) * 2 * Math.PI;

    ctx.beginPath();
    ctx.moveTo(150, 150);
    ctx.fillStyle = "green";
    ctx.arc(150, 150, 100, 0, incomeAngle);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(150, 150);
    ctx.fillStyle = "red";
    ctx.arc(150, 150, 100, incomeAngle, 2 * Math.PI);
    ctx.fill();
}

renderTransactions();

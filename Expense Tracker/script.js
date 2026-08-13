let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let editIndex = -1;

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("transactionList");
const filter = document.getElementById("filter");

addBtn.addEventListener("click", addTransaction);
filter.addEventListener("change", displayTransactions);

function addTransaction() {
    if (
        description.value === "" ||
        amount.value === "" ||
        date.value === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    const transaction = {
        description: description.value,
        amount: Number(amount.value),
        type: type.value,
        category: category.value,
        date: date.value
    };

    if (editIndex === -1) {
        transactions.push(transaction);
    } else {
        transactions[editIndex] = transaction;
        editIndex = -1;
        addBtn.textContent = "Add Transaction";
    }

    saveData();
    clearForm();
}

function displayTransactions() {

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    const selected = filter.value;

    transactions.forEach((t, index) => {

        if (selected !== "All" && t.category !== selected)
            return;

        if (t.type === "Income")
            income += t.amount;
        else
            expense += t.amount;

        const row = `
        <tr>
            <td>${t.date}</td>
            <td>${t.description}</td>
            <td>${t.category}</td>
            <td>${t.type}</td>
            <td>₹${t.amount}</td>
            <td>
                <button class="edit" onclick="editTransaction(${index})">
                    Edit
                </button>

                <button class="delete" onclick="deleteTransaction(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;

        list.innerHTML += row;

    });

    document.getElementById("income").textContent = "₹" + income;
    document.getElementById("expense").textContent = "₹" + expense;
    document.getElementById("balance").textContent = "₹" + (income - expense);

}

function editTransaction(index) {

    const t = transactions[index];

    description.value = t.description;
    amount.value = t.amount;
    type.value = t.type;
    category.value = t.category;
    date.value = t.date;

    editIndex = index;
    addBtn.textContent = "Update Transaction";

}

function deleteTransaction(index) {

    if (confirm("Delete this transaction?")) {

        transactions.splice(index, 1);
        saveData();

    }

}

function saveData() {

    localStorage.setItem("transactions", JSON.stringify(transactions));
    displayTransactions();

}

function clearForm() {

    description.value = "";
    amount.value = "";
    date.value = "";

}

displayTransactions();
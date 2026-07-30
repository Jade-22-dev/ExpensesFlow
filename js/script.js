import { renderUI } from "./helper/renderUI.js";
import { validateForm, setBudget } from "./helper/addHandler.js";
import { formatAmount } from "./helper/formatCurrency.js";
import { getExpenses, deleteExpense, getBudget } from "./helper/localStorage.js";
import { BUDGET_KEY, EXPENSES_KEY } from "./helper/localStorageKeys.js";
import formatFirstLetter from "./helper/formatFirstLetter.js";

const CATEGORY_DATA = {
    food: {
        icon: "restaurant",
        className: "food",
        color: "#34eb90"
    },
    bills: {
        icon: "payments",
        className: "bills",
        color: "#d580eb"
    },
    transportation: {
        icon: "directions_car",
        className: "transportation",
        color:"#34b7eb"
    }
};

const app = document.getElementById("app");
renderUI(app);

const totalExpensesEl = document.getElementById("total-expenses");
const budgetTotalEl = document.getElementById("budget-total");
const remainingTotalEl = document.getElementById("remaining-total");
const setMonthlyBudgetInput = document.getElementById("setMonthlyBudget");
const updateLimitBtn = document.getElementById("updateLimit");
const expensesList = document.getElementById("expensesList");
const filterSelect = document.getElementById("toFilter");
const form = document.getElementById("expenseForm");
const process = document.getElementById("processContainer")
const progressFill = document.querySelector(".progress-fill")
init();

function init() {
    renderBudget();
    renderExpenses();
    renderProcess();
    renderTotals();
}

function renderBudget() {
    const budget = getBudget(BUDGET_KEY);
    budgetTotalEl.textContent = `₱${formatAmount(budget)}`;
}

function renderTotals() {
    const expenses = getExpenses(EXPENSES_KEY);
    const budget = getBudget(BUDGET_KEY);
    const totalExpense = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
    const remaining = budget - totalExpense;

    if(remaining < 0){
        remainingTotalEl.style.color = "red"
    }else{
        remainingTotalEl.style.color = "var(--primary)"
    }

    totalExpensesEl.textContent = `₱${formatAmount(totalExpense)}`;
    remainingTotalEl.textContent = `₱${formatAmount(remaining)}`;
}

function renderExpenses(filter = "all") {
    const expenses = getExpenses(EXPENSES_KEY);
    const filtered = filter === "all" ? expenses : expenses.filter((item) => item.category === filter);

    expensesList.innerHTML = "";

    if (filtered.length === 0) {
        expensesList.innerHTML = `<p class="empty-state">No expenses yet.</p>`;
        return;
    }

    filtered.forEach((item) => {

        const categoryData  = CATEGORY_DATA[item.category]
        const li = document.createElement("li");
        li.innerHTML = `
            <div class="left-list">
                <span class="material-symbols-outlined icon ${categoryData.className}">${categoryData.icon}
                </span>
                <div class="wrap-list">
                    <p id="wrapLabel">${item.name}</p>
                    <p id="wrapCategory">${item.category}</p>
                </div>
            </div>

            <div class="right-list">
                <div class="totalAmount-container">
                    <p id="totalAmount">₱${formatAmount(item.amount)}</p>
                </div>

                <div class="delete-container">
                    <span class="material-symbols-outlined" id="deleteIcon" data-id="${item.id}">delete</span>
                </div>
            </div>
        `;
        expensesList.appendChild(li);
    });
}

function handleBudgetUpdate() {
    setBudget();
    renderBudget();
    renderTotals();
}

setMonthlyBudgetInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleBudgetUpdate();
});

updateLimitBtn.addEventListener("click", handleBudgetUpdate);

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm(form)) return;

    renderProcess();
    renderExpenses(filterSelect.value);
    renderTotals();
});

filterSelect.addEventListener("change", () => {
    renderExpenses(filterSelect.value);
});

expensesList.addEventListener("click", (e) => {
    const deleteIcon = e.target.closest("#deleteIcon");
    if (!deleteIcon) return;

    const id = Number(deleteIcon.dataset.id);
    deleteExpense(EXPENSES_KEY, id);
    renderExpenses(filterSelect.value);
    renderTotals();
    renderProcess();

});

function renderProcess(){

    const totalExpenses = getExpenses(EXPENSES_KEY)

    if(totalExpenses.length === 0){
        process.innerHTML = `<p class="empty-state">No data.</p>`;
        return
    }
    const totalExpen = totalExpenses.reduce((sum, currentNum) => sum+currentNum.amount, 0)


    const categoryTotals = {}


    totalExpenses.forEach((expense) => {
        if(!categoryTotals[expense.category]){
            categoryTotals[expense.category] = 0
        }

        categoryTotals[expense.category] += expense.amount

    })

    process.innerHTML = ""
    Object.entries(categoryTotals).forEach(([catego, amount]) => {

        const categoryColor = CATEGORY_DATA[catego]

        const percentage = (amount / totalExpen) * 100

        const category = formatFirstLetter(catego)

        process.innerHTML += `
        
                <div class="label">
                    <span>${category}</span>
                    <span>${percentage.toFixed(1)}%</span>
                </div>

                <div class="progress">
                    <div class="progress-fill" style="width:${percentage}%; background:${categoryColor.color};"></div>
                </div>
        `
    })
}



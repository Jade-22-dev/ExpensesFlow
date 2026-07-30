import { addExpenses, updateBudget } from "./localStorage.js";
import { BUDGET_KEY, EXPENSES_KEY } from "./localStorageKeys.js";

function showWarning(message, focusEl) {
    const warning = document.getElementById("warning");
    warning.textContent = message;

    setTimeout(() => {
        warning.textContent = "";
    }, 2000);

    focusEl.focus();
}

export function validateForm(form) {
    const expenseName = document.getElementById("expenseNameInput");
    const amount = document.getElementById("amountInput");
    const category = document.getElementById("category");

    if (!expenseName.value.trim()) {
        showWarning("Please enter an expense name.", expenseName);
        return false;
    }

    if (!amount.value || Number(amount.value) <= 0) {
        showWarning("Please enter a valid amount.", amount);
        return false;
    }

    if (!category.value) {
        showWarning("Please select a category.", category);
        return false;
    }

    addExpenses(EXPENSES_KEY, {
        id: Date.now(),
        name: expenseName.value.trim(),
        amount: Number(amount.value),
        category: category.value
    });

    form.reset();

    return true;
}

export function setBudget() {
    const budgetInput = document.getElementById("setMonthlyBudget");
    const budget = Number(budgetInput.value) || 0;
    budgetInput.value = "";

    updateBudget(BUDGET_KEY, budget);

    return budget;
}

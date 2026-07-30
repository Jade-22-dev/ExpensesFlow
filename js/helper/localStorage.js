// EXPENSES STORAGE
export function savedExpenses(key, expenses) {
    localStorage.setItem(key, JSON.stringify(expenses));
}

export function getExpenses(key) {
    return JSON.parse(localStorage.getItem(key)) ?? [];
}

export function addExpenses(key, newExpense) {
    const currentExpenses = getExpenses(key);
    const updatedExpenses = [...currentExpenses, newExpense];
    savedExpenses(key, updatedExpenses);
}

export function deleteExpense(key, id) {
    const updatedExpenses = getExpenses(key).filter((expense) => expense.id !== id);
    savedExpenses(key, updatedExpenses);
}

// BUDGET STORAGE
export function savedBudget(key, budget) {
    localStorage.setItem(key, JSON.stringify(budget));
}

export function getBudget(key) {
    return JSON.parse(localStorage.getItem(key)) ?? 0;
}

export function updateBudget(key, newBudget) {
    savedBudget(key, newBudget);
}

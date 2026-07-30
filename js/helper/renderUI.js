import formatFullDate from "./formatDate.js";

export function renderUI(app) {
    const date = formatFullDate(new Date());

    app.innerHTML = `
        <h1>ExpenseFlow</h1>
        <p class="status">Status as of <span id="date">${date}</span></p>

        <div class="layout-grid">
            <section class="label-container">
                <div class="label-header">
                    <p class="expenses-label">Total Expenses</p>
                    <span class="material-symbols-outlined">trending_up</span>
                </div>

                <p class="total-expenses" id="total-expenses">$0.00</p>

                <div class="limit-container">
                    <div class="limit">
                        <p class="budget-label limit-label">Budget limit</p>
                        <p class="limit-amount" id="budget-total">$0.00</p>
                    </div>

                    <div class="limit">
                        <p class="remaining-label limit-label">Remaining</p>
                        <p class="limit-amount" id="remaining-total">$0.00</p>
                    </div>
                </div>
            </section>

            <section class="set-budget">
                <div class="set-budget-label">
                    <span class="material-symbols-outlined">savings</span>
                    <span class="budget-setting">Budget Settings</span>
                </div>
                <label for="setMonthlyBudget" class="input-label">Set Monthly Budget</label>

                <input type="number" placeholder="$100" id="setMonthlyBudget">
                <button type="button" id="updateLimit">Update Limit</button>
            </section>

            <section class="distribution">
                <div class="set-distribution-label">
                    <span class="material-symbols-outlined">pie_chart</span>
                    <span class="budget-setting">Distribution</span>
                </div>

                <div class="process-container" id="processContainer">
                    <p class="empty-state">No data yet.</p>
                </div>
            </section>

            <section class="new-transaction">
                <p class="new-transaction-label">New Transaction</p>

                <form id="expenseForm">
                    <div class="input-field-expense">
                        <label for="expenseNameInput" class="expense-header">Expense Name</label>
                        <input type="text" id="expenseNameInput" placeholder="e.g Starbucks Coffee">
                    </div>

                    <div class="splits">
                        <div class="split">
                            <label for="amountInput">Amount</label>
                            <input type="number" id="amountInput" placeholder="0.00">
                        </div>
                        <div class="split">
                            <label for="category">Category</label>
                            <select name="category" id="category">
                                <option value="" selected disabled>Select category</option>
                                <option value="food">Food</option>
                                <option value="bills">Bills</option>
                                <option value="transportation">Transportation</option>
                            </select>
                        </div>
                    </div>

                    <p id="warning"></p>

                    <div class="add-expense">
                        <span class="material-symbols-outlined">send</span>
                        <button type="submit" id="addExpenseBtn">Add Expense</button>
                    </div>
                </form>
            </section>

            <section class="history-expenses">
                <div class="header">
                    <p class="history-title">Recent Expenses</p>
                    <div class="filter">
                        <label for="toFilter" class="filter-label">Filter:</label>
                        <select name="toFilter" id="toFilter" class="select-filter">
                            <option value="all" selected>All Categories</option>
                            <option value="food">Food</option>
                            <option value="bills">Bills</option>
                            <option value="transportation">Transportation</option>
                        </select>
                    </div>
                </div>

                <ul id="expensesList"></ul>
            </section>
        </div>
    `;
}

# Parser Study Guide: The Correct Order

This guide defines the optimal path to understanding our SQL Parser. Follow this sequence to master the code for your presentation.

---

## 📚 Study Phase 1: The Core Engine (Member 1)
**Goal:** Understand how the Parser starts and how it delegates work.

1.  **Read `Parser/parser_core.js` First.**
    *   **Focus:** The `constructor`, `parse()`, and `parseStatement()` methods.
    *   **Concept:** The "Dispatcher" pattern. It looks at the first word (SELECT, INSERT) and calls a specialist.
    *   **Key Helpers:** `eat(type)`, `matchesKeyword(word)`. These are the "rules" of the game.

## 📚 Study Phase 2: The Logic Expert (Member 4)
**Goal:** Understand the building blocks used by *everyone*.

2.  **Read `Parser/parser_expressions.js`.**
    *   **Why now?** Because `SELECT`, `INSERT`, and `UPDATE` all use expressions. You can't understand them without understanding this.
    *   **Focus:** `parseExpression()` and `parseCondition()`.
    *   **Concept:** "Recursion". `(1 + 2)` calls itself to handle the parenthesis.

## 📚 Study Phase 3: The Simple Commands (Member 3)
**Goal:** Learn how to use the blocks to build simple structures.

3.  **Read `Parser/parser_insert.js`.**
    *   **Focus:** It's linear: `INSERT` -> `INTO` -> Table -> Columns -> Values.
4.  **Read `Parser/parser_update.js` & `Parser/parser_delete.js`.**
    *   **Focus:** How they use `parseCondition()` for the `WHERE` clause.
5.  **Read `Parser/parser_ddl.js`.**
    *   **Focus:** `CREATE TABLE`. It's different because it defines TYPES (INT, VARCHAR), not values.

## 📚 Study Phase 4: The Big Boss (Member 2)
**Goal:** Master the most complex statement.

6.  **Read `Parser/parser_select.js`.**
    *   **Why last?** It combines everything: Column lists, Tables (with Aliases), JOINs, WHERE logic, ORDER BY.
    *   **Focus:** The specific order of keywords. You cannot have `WHERE` before `FROM`.

---

## 🛠️ How to Present (The Mental Model)

When explaining this to the professor/class:

1.  **Analogy:** "The Parser is like a Factory."
2.  **Core (`parser_core.js`):** The **Manager**. He receives the order and decides which **Department** handles it.
3.  **Expressions (`parser_expressions.js`):** The **Tool Shop**. They provide the math and logic tools used by all departments.
4.  **Commands (Insert/Update/Delete):** The **Assembly Lines**. They follow a strict recipe.
5.  **Select (`parser_select.js`):** The **Research Lab**. It gathers data from many places (JOINS) and filters it (WHERE).

# SQL Parser Study Sequence

This guide focuses strictly on the `Parser` folder. Follow this sequence to understand how the parser functions, from the entry point to specific statement logic.

## 1. The Traffic Controller: `Parser/parser_core.js`

**Start here.** This file sets up the `Parser` class and controls the entire flow.

*   **Key Concept:** The Dispatcher.
*   **What to read:**
    *   `constructor(tokens)`: Initializes the parser state.
    *   `parse()`: The main entry point. notice how it handles the EOF and optional semicolons.
    *   `parseStatement()`: The "Switchboard". It looks at the current token (e.g., `SELECT`) and decides which function to call next.
    *   **Crucial Helpers:** `eat(type)`, `eatKeyword(keyword)`, `matchesKeyword(keyword)`. *Every other file uses these.*

## 2. The Logic Engine: `Parser/parser_expressions.js`

**Prerequisite for all statements.** Before parsing a full command like `SELECT` or `UPDATE`, you must know how to parse the smaller logic pieces (values, math, conditions).

*   **Key Concept:** Recursive Descent for Expressions.
*   **What to read:**
    *   `parseExpression()`: Handles identifiers, literals, and math.
    *   `parseCondition()`: Handles `WHERE` clauses (AND/OR logic).
    *   `parseAtom()`: The bottom of the recursion (actual values).

## 3. The Heavy Lifter: `Parser/parser_select.js`

**The most complex statement.** This file brings everything together: keywords, identifiers, and expressions.

*   **Key Concept:** Structured Data Retrieval.
*   **What to read:**
    *   `parseSelect()`: Trace the order: `SELECT` -> Columns -> `FROM` -> Table -> `JOIN` -> `WHERE`.
    *   `parseColumnList()`: Uses `parseExpression` to handle things like `count(*)`.
    *   `parseJoin()`: Notice how it handles different join types.

## 4. The Modifiers: Data Manipulation (DML)

These generic three files handle changing data. They share a similar structure to `SELECT` but are simpler.

### A. `Parser/parser_insert.js`
*   **Structure:** `INSERT INTO` -> Table -> `(Columns)` -> `VALUES` -> `(Values)`.
*   **Note:** It uses `parseExpressionList` for the values.

### B. `Parser/parser_update.js`
*   **Structure:** `UPDATE` -> Table -> `SET` -> Assignments -> `WHERE`.
*   **Note:** Uses `parseCondition` for the `WHERE` clause, just like `SELECT`.

### C. `Parser/parser_delete.js`
*   **Structure:** `DELETE FROM` -> Table -> `WHERE`.
*   **Note:** The simplest of the bunch.

## 5. The Architects: Data Definition (DDL)

**File:** `Parser/parser_ddl.js`

These commands change the *structure* of the database, not the data itself.

*   **Key Concept:** Schema Management.
*   **What to read:**
    *   `parseCreate()`: Handles `CREATE TABLE` and column definitions (types like `INT`, `VARCHAR`).
    *   `parseDrop()`: Simple command to remove tables/databases.
    *   `parseAlter()`: Modifies table structure (ADD/DROP COLUMN).

---

## Suggested Trace Practice

To cement your understanding, trace this imaginary execution flow for:
`UPDATE users SET age = 21 WHERE name = 'Bob';`

1.  **`parser_core.js`**: `parseStatement` sees `UPDATE`, calls `parseUpdate`.
2.  **`parser_update.js`**:
    *   Consumes `UPDATE`, `users`, `SET`.
    *   Calls `parseAssignment` -> `age`, `=`, `21`.
    *   Sees `WHERE`, calls `parseCondition`.
3.  **`parser_expressions.js`**:
    *   `parseCondition` parses `name`, `=`, `'Bob'`.
4.  **`parser_core.js`**: `parse` confirms syntax is valid.

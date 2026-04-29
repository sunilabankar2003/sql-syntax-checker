# Team Presentation Guide: SQL Syntax Checker

This guide assigns a specific role to each of your 4 team members. Each member "owns" one part of the code.

---

## 🎭 The Cast (Roles)

1.  **Member 1: The Architect (Core Engine)**
    *   **Focus**: Lexer & Parser Setup.
    *   **Files**: `Lexer/lexer_core.js`, `Lexer/lexer_rules.js`, `Parser/parser_core.js`.
    *   **Analogy**: "I built the foundation and the engine."

2.  **Member 2: The Query Specialist (SELECT)**
    *   **Focus**: Reading data.
    *   **Files**: `Parser/parser_select.js`.
    *   **Analogy**: "I handle finding and retrieving the data."

3.  **Member 3: The Commander (Modifications)**
    *   **Focus**: Changing/Creating data.
    *   **Files**: `Parser/parser_commands.js` (Split into `parser_insert.js`, `parser_update.js`, etc.)
    *   **Analogy**: "I handle creating tables and updating records."

4.  **Member 4: The Logician (Expressions)**
    *   **Focus**: Math & Conditions.
    *   **Files**: `Parser/parser_expressions.js`.
    *   **Analogy**: "I handle the math and logic inside every command."

---

## 🗣️ Member 1: The Architect

**"I built the Core Engine."**

**What to Explanation:**
*   "My job was to read the raw text and prepare it for processing."
*   **The Lexer**: "First, I convert the text into Tokens (Labels). I check `isDigit`, `isAlpha`, etc."
*   **The Parser Core**: "I created the `Parser` class. It has the `eat()` method which enforces rules."
*   **Key Concept**: "Recursion". I start the process, and pass control to my team members.

**Code to Show:**
*   `tokenize()` in `lexer_core.js`.
*   `eat()` and `advance()` in `parser_core.js`.

---

## 🗣️ Member 2: The Query Specialist

**"I handle the SELECT statements."**

**What to Explanation:**
*   "SELECT is the most complex command because it has so many optional parts."
*   **Order Matters**: "I check for keywords in a strict order: `SELECT` -> `FROM` -> `JOIN` -> `WHERE` -> `GROUP BY` -> `ORDER BY`."
*   **JOINs**: "I handle connection to other tables using `parseJoin()`."

**Code to Show:**
*   `parseSelect()` in `parser_select.js`.
*   Show the `if (matchesKeyword('WHERE'))` logic.

---

## 🗣️ Member 3: The Commander

**"I handle Database Structure and Modification."**

**What to Explanation:**
*   "I handle the `INSERT`, `UPDATE`, `DELETE` and `CREATE` commands."
*   **The Dispatcher**: "I implemented `parseStatement()`. It looks at the first word (like 'INSERT') and decides which function to call."
*   **Structure**: "For `CREATE TABLE`, I parse column definitions and types (INT, VARCHAR)."

**Code to Show:**
*   `parseStatement()` (The Switchboard).
*   `parseInsert()` logic (columns vs values).

---

## 🗣️ Member 4: The Logician

**"I handle the Math and Logic inside the queries."**

**What to Explanation:**
*   "My code is used by EVERYONE else. When Member 2 needs a `WHERE` clause, they call ME."
*   **Expressions**: "I parse things like `age > 18` or `salary * 1.5`."
*   **Recursion**: "I handle parentheses `( )`. If I see a `(`, I call myself recursively to solve the inner math first."
*   **Strictness**: "I ensure you can't compare apples to oranges if the syntax is wrong."

**Code to Show:**
*   `parseExpression()` (The recursive logic).
*   `parseCondition()` (Handling `AND` / `OR`).

---

## 🚀 Presentation Flow

1.  **Member 1** opens: "We built a SQL Parser from scratch. No Libraries. I built the Lexer..."
2.  **Member 1** passes to **Member 3**: "Once the engine is running, the Dispatcher takes over..."
3.  **Member 3**: "I route the commands. If it's a `SELECT`, I pass to Member 2..."
4.  **Member 2**: "I parse the query structure. But for the `WHERE` clause, I need Member 4..."
5.  **Member 4**: "I resolve the logic. And that's how we validate the query."

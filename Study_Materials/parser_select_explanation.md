# Parser Explained: SELECT (`parser_select.js`)

**Role:** The Big Boss (Research Lab).
**Who:** Team Member 2.

This is the most complex function because it ties everything together.

---

## 1. The Strict Sequence

SQL mandates a specific order. You cannot say `FROM users SELECT *`.
Our code enforces this strictly:

1.  `SELECT` (Required)
2.  `FROM` (Required)
3.  `JOIN` (Optional, Multiple)
4.  `WHERE` (Optional)
5.  `GROUP BY` (Optional)
6.  `ORDER BY` (Optional)

## 2. Parsing Columns (`parseColumnList`)

```javascript
    parseColumnList() {
        if (token === '*') {
            this.advance(); // SELECT *
        } else {
            this.parseExpression(); // col1
            while (comma) {
                this.parseExpression(); // col2, col3...
            }
        }
    }
```

*   **Logic:** We either eat a star OR we eat a list of expressions.

## 3. Parsing JOINs (`parseJoin`)

This is where multi-table magic happens.

```javascript
    parseJoin() {
        // 1. Identify Type: INNER, LEFT, RIGHT...
        if (LEFT) ...

        // 2. Eat "JOIN"
        this.eatKeyword('JOIN');

        // 3. Table Name
        this.parseTable();

        // 4. ON Condition
        this.eatKeyword('ON');
        this.parseCondition(); // Uses Member 4!
    }
```

*   **Lookahead:** Before calling `parseJoin`, we check `isJoinStart()` to see if the next word is `JOIN`, `LEFT`, `INNER`, etc.

## 4. The Grand Finale: `parseSelect`

```javascript
    parseSelect() {
        this.eatKeyword('SELECT');
        this.parseColumnList();
        
        this.eatKeyword('FROM');
        this.parseTable();

        while (this.isJoinStart()) {
            this.parseJoin();
        }

        if (WHERE) this.parseCondition();
        if (GROUP) ...
        if (ORDER) ...
    }
```

*   **Key Takeaway:** It’s just a checklist! We go down the list and check if each part exists. If it does, we parse it. If not, we skip it (unless it's required like FROM).

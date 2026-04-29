# Parser Explained: Commands (Insert, Update, Delete, DDL)

**Role:** The Assembly Line Workers.
**Who:** Team Member 3.

These commands follow a strict "Recipe".

---

## 1. INSERT (`parser_insert.js`)

**Recipe:** `INSERT INTO` -> `Table` -> `(Columns)` -> `VALUES` -> `(Values)`

```javascript
    parseInsert() {
        this.eatKeyword('INSERT');
        this.eatKeyword('INTO');
        this.parseIdentifier(); // Table Name

        // Optional Columns (name, age)
        if (this.currentToken.value === '(') {
            this.parseIdentifierList();
        }

        this.eatKeyword('VALUES');

        // Loop for values: (1, 'A'), (2, 'B')
        do {
            this.parseExpressionList(); // Uses Member 4!
            if (comma) continue;
            else break;
        } while (true);
    }
```

*   **Key:** Notice how we use `parseExpressionList`. Member 3 doesn't know how to parse `(1 + 1)`. They ask Member 4 to do it.

## 2. UPDATE (`parser_update.js`)

**Recipe:** `UPDATE` -> `Table` -> `SET` -> `Assignments` -> `WHERE`

```javascript
    parseUpdate() {
        this.eatKeyword('UPDATE');
        this.parseIdentifier(); // Table
        this.eatKeyword('SET');
        
        this.parseAssignmentList(); // col = val, col2 = val2

        if (WHERE) {
            this.parseCondition(); // Uses Member 4!
        }
    }
```

*   **Assignments:** `col = val`. Simple loop.

## 3. DELETE (`parser_delete.js`)

**Recipe:** `DELETE` -> `FROM` -> `Table` -> `WHERE`

```javascript
    parseDelete() {
        this.eatKeyword('DELETE');
        if (FROM) this.eatKeyword('FROM'); // Optional word
        this.parseIdentifier();
        
        if (WHERE) {
            this.parseCondition(); // Uses Member 4!
        }
    }
```

*   **Simplicity:** This is the easiest command.

## 4. DDL (`parser_ddl.js`)

**Role:** Creating the structure itself.

```javascript
    parseCreate() {
        this.eatKeyword('CREATE');
        this.eatKeyword('TABLE');
        this.parseIdentifier(); // Name

        // Column Definitions: (id INT, name VARCHAR)
        this.parseColumnDefinitions();
    }
```

*   **Unique Part:** It parses **Types** (`INT`, `VARCHAR`).
*   `parseDataType()`: Just eats the word `INT` or `VARCHAR`. It doesn't check if they are valid SQL types deeply, just that they are there.

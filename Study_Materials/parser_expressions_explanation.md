# Parser Explained: Expressions (`parser_expressions.js`)

**Role:** The Logic Expert (Tool Shop).
**Who:** Team Member 4.

This file is used by *everyone*. It handles the "Math" and "Logic" inside SQL.

---

## 1. The Concept of Recursion

This is the hardest part.
*   **Analogy:** Opening a Matryoshka doll.
*   `age > (18 + 2)`
    1.  I see `age >`. Okay.
    2.  I see `(`. Uh oh. I need to solve what's inside FIRST.
    3.  I call myself: `parseExpression()`.
    4.  It solves `18 + 2` -> `20`.
    5.  It sees `)`. Done!
    6.  I return `20`.
    7.  Now I solve `age > 20`.

## 2. Default `parseExpression()`

```javascript
    parseExpression() {
        // 1. Recursive: Handle parenthesis first ((1+2))
        if (this.currentToken.value === '(') {
            this.eat(TokenType.PUNCTUATION);
            this.parseCondition(); 
            this.eat(TokenType.PUNCTUATION);
            return;
        }

        // 2. Parse the "Atom" (Number, String, Column)
        this.parseAtom();

        // 3. Check for Operator (+, -, =, >)
        while (this.isOperator()) {
            this.eat(TokenType.OPERATOR);
            this.parseExpression();       // RECURSION!
        }
    }
```

*   **Logic:**
    1.  Is it a group `(...)`? If yes, dive in (recurse).
    2.  Is it a value (123, 'apple')? Read it (`parseAtom`).
    3.  Is there more (`+ 5`)? Read the operator and call myself again for the right side.

## 3. Parsing Conditions (`parseCondition`)

```javascript
    parseCondition() {
        // Parse left side (age > 18)
        this.parseExpression();

        // Check for AND / OR
        while (this.matchesKeyword('AND') || this.matchesKeyword('OR')) {
            this.eatKeyword(operator);
            this.parseExpression();    // Parse right side
        }
    }
```

*   **Why Separate?** SQL treats `WHERE` logic (AND/OR) slightly differently than math (`+`, `*`). We group them here.
*   **Member 2 use this:** In `parser_select.js`, when we see `WHERE`, we just call `this.parseCondition()`. We don't care *how* it works, we just trust Member 4 to handle it.

## 4. Helper `parseAtom()`

```javascript
    parseAtom() {
        if (IDENTIFIER) ...
        else if (STRING) ...
        else if (NUMBER) ...
        else Error!
    }
```

*   **Role:** The "Leaf Node". It stops the recursion. It just eats a single value.

# Parser Explained: Core Engine (`parser_core.js`)

**Role:** The Traffic Controller.
**Who:** Team Member 1.

This file is the "Entry Point". Every query starts here.

---

## 1. Class Setup & Constructor

```javascript
class Parser {
    constructor(tokens) {
        this.tokens = tokens;       // The list of labels from the Lexer
        this.position = 0;          // Current spot in the list
        this.currentToken = this.tokens[0]; // The label we are looking at RIGHT NOW
    }
```

*   **Java Analogy:** Like an `Iterator` or `Scanner`. We have a list of tokens and an index (`position`).
*   **Why:** We need to track where we are. We can't see the whole query at once; we look at one token at a time.

## 2. The Main `parse()` Method

```javascript
    parse() {
        if (this.currentToken.type === TokenType.EOF) {
            return { success: true };
        }

        // 1. Decide which statement to parse
        this.parseStatement();

        // 2. Check for optional semicolon
        if (this.currentToken.value === ';') {
            this.advance();
        }
        
        // ... Check for leftover garbage ...
    }
```

*   **Logic:**
    1.  Are we done? (EOF)
    2.  No? Then try to understand the sentence (`parseStatement`).
    3.  Did they add a semicolon? Good, skip it.
    4.  Is there still stuff left? Error! (e.g., `SELECT * FROM users EXTRA_WORD`)

## 3. The Dispatcher (`parseStatement`)

```javascript
    parseStatement() {
        const command = this.currentToken.value.toUpperCase();

        if (command === 'SELECT') {
            this.parseSelect(); 
        } else if (command === 'INSERT') {
            this.parseInsert();
        // ... etc
```

*   **Why:** We don't know what the user wants yet. We look at the **first word**.
*   **Java Analogy:** A `switch` case or `if-else` block.
*   **Delegation:** If it's a `SELECT`, the Core says "I don't know how to handle this, `parseSelect` (Member 2), you take over!"

## 4. The Rules (`eat`, `advance`)

```javascript
    eat(type) {
        if (this.currentToken.type === type) {
            this.advance();
        } else {
            throw this.error(...);
        }
    }
```

*   **Concept:** "Eating" a token means "I expected this specific thing, and I found it. Yum! Now move to the next one."
*   **Strictness:** If I expect a `KEYWORD` but find a `NUMBER`, I cry (throw Error). This is how we enforce Grammar.

```javascript
    advance() {
        this.position++;
        if (this.position < this.tokens.length) {
            this.currentToken = this.tokens[this.position];
        }
    }
```

*   **Logic:** Just moves the cursor forward. Simple index increment.

# Line-by-Line Explanation: `lexer_core.js` (Beginner Edition)

This document explains every single line of `lexer_core.js`. Since you know Java, I have added a **"Java Analogy"** and a **"Why?"** section for every block to help you understand the *reasoning* behind the code.

---

### 1. File Header & Comments

```javascript
1: /**
2:  * lexer_core.js
3:  * Responsible for the core Lexer structure and Token definitions.
4:  * ...
7:  */
```
*   **What**: A multi-line comment block.
*   **Java Analogy**: Same as `/* ... */` in Java.
*   **Why?**: documentation. It tells the panel you are organized and follow the rules (No Regex).

---

### 2. Token Types (The "Labels")

```javascript
10: const TokenType = {
11:     KEYWORD: 'KEYWORD',
12:     IDENTIFIER: 'IDENTIFIER',
13:     OPERATOR: 'OPERATOR',
// ...
18: };
```
*   **What**: We create a constant object named `TokenType` to store our fixed category names.
*   **Java Analogy**: This is exactly like a Java **Enum**.
    ```java
    public enum TokenType { KEYWORD, IDENTIFIER, OPERATOR ... }
    ```
*   **Why?**: To avoid "Magic Strings". If we typed `'KEYWORD'` everywhere and misspelled it as `'KEYWROD'`, the code would break silently. Using `TokenType.KEYWORD` ensures consistency.

---

### 3. The Token Class (The "Data Carrier")

```javascript
20: class Token {
21:     constructor(type, value, line, column) {
22:         this.type = type;
23:         this.value = value;
24:         this.line = line;
25:         this.column = column;
26:     }
27: }
```
*   **What**: A class that holds data about one piece of the SQL query.
*   **Java Analogy**: A standard Java Data Class (POJO).
    ```java
    public class Token {
        public String type;
        public String value;
        public int line;
        public Token(String type, String value, int line) {
            this.type = type; // ...
        }
    }
    ```
*   **Why?**: We need to bundle related data together. A token isn't just the word "SELECT"; it's the word "SELECT" *plus* the fact that it's a KEYWORD *plus* that it was found on Line 1.

---

### 4. The Lexer Class & Constructor (The "Setup")

```javascript
29: class Lexer {
30:     constructor(input) {
31:         this.input = input;
32:         this.position = 0;
33:         this.line = 1;
34:         this.column = 1;
```
*   **What**: The main class setup.
*   **Java Analogy**:
    ```java
    public class Lexer {
        String input;
        int position = 0;
        public Lexer(String input) { this.input = input; }
    }
    ```
*   **Why?**:
    *   `input`: We need to remember the string we are analyzing.
    *   `position`: We need a "finger" to point at the current character we are reading. It starts at index 0.
    *   `line/column`: We need to track location so if there's an error, we can tell the user *exactly* where it is.

---

### 5. Verified Keywords (The "Dictionary")

```javascript
37:         this.keywords = new Set([
38:             'SELECT', 'FROM', 'WHERE', ...
50:         ]);
51:     }
```
*   **What**: A list of all words that have special meaning in SQL.
*   **Java Analogy**: `Set<String> keywords = new HashSet<>(Arrays.asList("SELECT", ...));`
*   **Why?**: When we see the word "users", we check this list. Is "users" in the list? No -> It's a Table Name. Is "SELECT" in the list? Yes -> It's a Command.
*   **Why a `Set`?**: In Computer Science, checking if an item exists in a `Set` is **O(1)** (instant), whereas checking a `List` is **O(N)** (slow). This proves to the panel you care about performance.

---

### 6. The Main Loop (The "Engine")

```javascript
57:     tokenize() {
58:         const tokens = [];
```
*   **What**: The method you call to start the work. It initializes an empty list.
*   **Java Analogy**: `List<Token> tokens = new ArrayList<>();`

```javascript
60:         while (this.position < this.input.length) {
61:             const char = this.peek();
```
*   **What**: A loop that runs until we hit the end of the string. `peek()` gets the character under our "finger".
*   **Why?**: We must process every single character. `peek()` is safe because it doesn't move the finger yet; it just looks.

---

### 7. Handling Whitespace (The "Filter")

```javascript
64:             if (this.isWhitespace(char)) {
65:                 this.advance();
66:                 continue;
67:             }
```
*   **What**: Check if it's a space. If so, move forward (`advance`) and restart the loop (`continue`).
*   **Why?**: SQL doesn't care about spaces. `SELECT *` is the same as `SELECT      *`. We want to remove this "noise" so the Parser doesn't have to deal with it.

---

### 8. Dispatching to Rules (The "Traffic Cop")

```javascript
70:             if (this.isAlpha(char)) {
71:                 tokens.push(this.readIdentifier());
72:                 continue;
73:             }
```
*   **What**: If the character is a Letter, we assume it's the start of a Word. We call `readIdentifier()` to read the *rest* of the word.
*   **Java Analogy**: `if (Character.isLetter(char)) { ... }`
*   **Why?**: This is the "Dispatcher" logic. It looks at just *one* character to decide which complex rule to run.

```javascript
76:             if (this.isDigit(char)) {
77:                 tokens.push(this.readNumber());
78:                 continue;
79:             }
```
*   **What**: If it's a digit (0-9), it must be a Number. Call `readNumber()`.

```javascript
82:             if (char === "'" || char === '"') {
83:                 tokens.push(this.readString(char));
84:                 continue;
85:             }
```
*   **What**: If it's a quote, it must be the start of a String. Call `readString()`.

---

### 9. Catch-All for Symbols (The "Fallback")

```javascript
88:             tokens.push(this.readPunctuationOrOperator());
```
*   **What**: If it wasn't a letter, number, or space, it MUST be a symbol (like `+`, `=`, `,`).
*   **Why?**: We don't need an `if` here because it's the only option left.

---

### 10. End of File (The "Stop Sign")

```javascript
92:         tokens.push(new Token(TokenType.EOF, '', this.line, this.column));
93:         return tokens;
94:     }
```
*   **What**: We add a special `EOF` token at the very end.
*   **Why?**: The Parser (step 2) needs to know when to stop asking "What's next?". It's like the period at the end of a sentence.

---

### 11. Helper Methods (The "Tools")

#### The `isWhitespace` Check
```javascript
123:    isWhitespace(char) {
124:        // Manual check for whitespace characters
125:        return char === ' ' || char === '\t' || char === '\n' || char === '\r';
126:    }
```
*   **What**: Returns `true` if the character is a Space, Tab (`\t`), Newline (`\n`), or Carriage Return (`\r`).
*   **Java Analogy**: `Character.isWhitespace(char)`
*   **Why Manual?**: We are allowed to use `/\s/.test(char)` (Regex), but the strict rules of your project say **No Regex**. This manual check is actually *faster*.

#### The `isAlpha` Check (Is it a letter?)
```javascript
128:    isAlpha(char) {
129:        // Check if character is a letter (A-Z or a-z) or underscore
130:        return (char >= 'a' && char <= 'z') ||
131:            (char >= 'A' && char <= 'Z') ||
132:            char === '_';
133:    }
```
*   **What**: Returns `true` if the character is `a-z`, `A-Z`, or `_`.
*   **Java Analogy**: `Character.isLetter(char) || char == '_'`
*   **How it works**: Computers store characters as numbers (ASCII).
    *   `'a'` is 97. `'z'` is 122.
    *   Only if `char` is between 97 and 122 is it a lowercase letter.
*   **Why the underscore?**: In SQL (and most languages), variable names can contain underscores (e.g., `user_id`). So we treat `_` like a letter.

#### The `isDigit` Check (Is it a number?)
```javascript
135:    isDigit(char) {
136:        // Check if character is a number (0-9)
137:        return char >= '0' && char <= '9';
138:    }
```
*   **What**: Returns `true` if the character is `0`, `1`, ... `9`.
*   **Java Analogy**: `Character.isDigit(char)`
*   **Why?**: We use this to detect the start of a number literal (like `123`).

#### The `isAlphaNumeric` Check (Letters AND Numbers)
```javascript
140:    isAlphaNumeric(char) {
141:        // Handle optional chaining in case char is null/undefined at EOF
142:        if (!char) return false;
143:        return this.isAlpha(char) || this.isDigit(char);
144:    }
```
*   **What**: Returns `true` if the character is EITHER a letter OR a number.
*   **Java Analogy**: `Character.isLetterOrDigit(char)`
*   **Why?**: We need this for **Identifiers**.
    *   A variable name *cannot start* with a number (`1st_place` is invalid).
    *   But it *can contain* a number (`user1`, `table2`).
    *   So, we start with `isAlpha`, but for the rest of the word, we loop using `isAlphaNumeric`.

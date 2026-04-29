# Line-by-Line Explanation: `lexer_rules.js`

This guide explains the "Rules" file. This is where the actual logic for reading words, numbers, and symbols lives.

---

### 1. Extending the Class (The "Plug-in" Pattern)

```javascript
9: Object.assign(Lexer.prototype, {
```
*   **What**: We are adding new methods to the existing `Lexer` class *from a different file*.
*   **Java Analogy**: Java doesn't strictly support this. The closest thing is **Partial Classes** (in C#) or **Extension Methods**.
    *   Imagine if you could write `public class Lexer` in File A, and then add `readNumber()` to it in File B.
*   **Why?**: This allows us to keep the `Lexer` core engine small and clean, while moving all the messy "how to read specific things" logic here.

---

### 2. Reading Identifiers (Variables & Keywords)

```javascript
11:     readIdentifier() {
12:         const startLine = this.line;
13:         const startColumn = this.column;
14:         let value = '';
```
*   **What**: We start reading a word. We remember *where* we started (`startLine`, `startColumn`) because if this turns out to be an error later, we want to point to the *start* of the word, not the end.

```javascript
17:         while (this.position < this.input.length && this.isAlphaNumeric(this.peek())) {
18:             value += this.advance();
19:         }
```
*   **What**: Keep reading as long as the character is a Letter or Number (`isAlphaNumeric`).
*   **Java Analogy**: `StringBuilder sb = new StringBuilder(); while(...) { sb.append(char); }`
*   **Why?**: `user_id1` is valid. `1st_user` is not. The Core file checked the *first* letter (`isAlpha`). This loop checks the *rest* (`isAlphaNumeric`).

```javascript
22:         const upperValue = value.toUpperCase();
23:         const type = this.keywords.has(upperValue) ? TokenType.KEYWORD : TokenType.IDENTIFIER;
24:         return new Token(type, value, startLine, startColumn);
25:     },
```
*   **What**: We check if the word we just read is in our `keywords` Set (defined in Core).
*   **Logic**:
    *   If `value` is "select" -> `upperValue` is "SELECT" -> Found in Set -> Type is **KEYWORD**.
    *   If `value` is "users" -> `upperValue` is "USERS" -> Not in Set -> Type is **IDENTIFIER**.

---

### 3. Reading Numbers (Integers & Decimals)

```javascript
28:     readNumber() {
// ...
34:         while (this.position < this.input.length && this.isDigit(this.peek())) {
35:             value += this.advance();
36:         }
```
*   **What**: Reads the integer part (e.g., "123").

```javascript
39:         if (this.position < this.input.length && this.peek() === '.') {
40:             value += this.advance(); // consume '.'
43:             if (this.position < this.input.length && this.isDigit(this.peek())) {
44:                 while (this.position < this.input.length && this.isDigit(this.peek())) {
45:                     value += this.advance();
46:                 }
47:             }
```
*   **What**: Checks for a dot `.`. If found, it reads the fractional part (e.g., ".45").
*   **Result**: It behaves like `Double.parseDouble()` logic but manually. "123" becomes `LITERAL_NUMBER`. "123.45" also becomes `LITERAL_NUMBER`.

---

### 4. Reading Strings (Quotes)

```javascript
56:     readString(quoteChar) {
// ...
59:         this.advance(); // Skip opening quote
```
*   **Note**: `quoteChar` tells us if it started with `'` or `"`. We need to look for the *matching* closing quote.

```javascript
62:         while (this.position < this.input.length && this.peek() !== quoteChar) {
64:             value += this.advance();
65:         }
```
*   **What**: Read everything UNTIL we hit the closing `quoteChar`.

```javascript
67:         if (this.position >= this.input.length) {
69:             throw new Error(`Unterminated string...`);
70:         }
```
*   **What**: If we hit end of file `EOF` before finding a closing quote, it's a Syntax Error. The user forgot to close the string.

```javascript
72:         this.advance(); // Skip closing quote
73:         return new Token(TokenType.LITERAL_STRING, value, startLine, startColumn);
```
*   **What**: We consume the closing quote so it doesn't get read again. Then we return the token *without* the quotes used in the value.

---

### 5. Reading Symbols (Operators & Punctuation)

```javascript
76:     readPunctuationOrOperator() {
79:         const char = this.advance();
```
*   **What**: We consume the current character.

```javascript
82:         if (char === ',' || char === ';' || char === '(' || char === ')') {
83:             return new Token(TokenType.PUNCTUATION, char, startLine, startColumn);
84:         }
```
*   **What**: Simple structure symbols are `PUNCTUATION`.

```javascript
88:         const nextChar = this.peek();
89:         const twoCharOp = char + nextChar;
91:         const multiCharOps = new Set(['>=', '<=', '<>', '!=']);
93:         if (multiCharOps.has(twoCharOp)) {
94:             this.advance(); // consume the second character
95:             return new Token(TokenType.OPERATOR, twoCharOp, startLine, startColumn);
96:         }
```
*   **What**: **Lookahead**. We checked `>`, but is the *next* thing `=`?
*   **Why?**: `>` is "Greater Than". `>=` is "Greater Than or Equal". They are different operators.
*   **Logic**: If we see `>=` in our set, we consume the extra `=` and return the 2-char operator.

```javascript
100:        if (singleOps.has(char)) {
101:            return new Token(TokenType.OPERATOR, char, startLine, startColumn);
102:        }
```
*   **What**: If it wasn't a 2-char operator, check if the single char itself is an operator (like `+`, `-`, `*`).

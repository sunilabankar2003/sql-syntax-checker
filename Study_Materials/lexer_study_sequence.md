# Lexer Study Sequence

This guide breaks down the `Lexer` folder. The Lexer's job is to take a raw string (your query) and chop it up into meaningful "Tokens".

**Goal:** Transform `"SELECT *"` $\rightarrow$ `[TOKEN_KEYWORD('SELECT'), TOKEN_OPERATOR('*')]`

---

## Part 1: The Core Setup (`lexer_core.js`)

Start by opening `Lexer/lexer_core.js`. This file defines *what* a token is and *how* we move through the text.

### 1. The Vocabulary (`TokenType`)
**Lines 7-14:**
This is our dictionary. We define every type of "word" our language understands.
*   `KEYWORD`: Reserved words like `SELECT`, `FROM`.
*   `IDENTIFIER`: User-defined names like table names (`users`) or columns (`age`).
*   `OPERATOR`: Symbols like `=`, `+`, `>`.
*   `LITERAL_STRING` / `NUMBER`: Actual values like `'Hello'` or `123`.
*   `EOF`: "End Of File" - marks the end of the input.

### 2. The Container (`Token` Class)
**Lines 19-26:**
A simple box to hold data. Every time we find a valid word/symbol, we create a `new Token(...)`.
*   `type`: One of the `TokenType` values above.
*   `value`: The actual text (e.g., "SELECT").
*   `line`, `coloumn`: Where we found it (crucial for error reporting).

### 3. The Initialization (`Lexer` Constructor)
**Lines 28-49:**
*   `this.query`: Stores the raw SQL string.
*   `this.position`: Points to the character we are currently looking at (starts at 0).
*   `this.keywords`: A generic `Set` of all SQL keywords. If a word is in this set, it's a `KEYWORD`; otherwise, it's an `IDENTIFIER`.

### 4. Navigation Tools (The "Eyes" and "Feet")
**Lines 50-73:**
*   `peek()`: Look at the current character *without* moving.
*   `advance()`: Return the current character and **move forward** (`position++`). Also updates line/column counters.

### 5. The Main Loop (`tokenize`) - **CRITICAL**
**Lines 92-118:**
This is the engine. It loops through the string until the end.
*   **Logic:**
    1.  Is it a space? $\rightarrow$ Skip it (`advance()`).
    2.  Is it a letter? $\rightarrow$ Call `readIdentifier()`.
    3.  Is it a number? $\rightarrow$ Call `readNumber()`.
    4.  Is it a quote? $\rightarrow$ Call `readString()`.
    5.  Symbol? $\rightarrow$ Call `readPunctuationOperator()`.

---

## Part 2: The Rules (`lexer_rules.js`)

Open `Lexer/lexer_rules.js`. This file contains the logic for *reading* specific types of tokens. It adds methods to the `Lexer` class.

### 1. Identify Words (`readIdentifier`)
**Lines 2-15:**
*   **Loop:** While the current character is a letter or number, keep `advance()`-ing and building the `value` string.
*   **Decision (Line 12):** Once the word is finished (e.g., "SELECT"), check `this.keywords.has(upperValue)`.
    *   If yes $\rightarrow$ It's a `TokenType.KEYWORD`.
    *   If no $\rightarrow$ It's a `TokenType.IDENTIFIER` (a table/column name).

### 2. Read Numbers (`readNumber`)
**Lines 17-34:**
*   **Loop:** Consumes digits (`0-9`).
*   **Decimal Check (Line 25):** If it hits a dot `.`, it consumes it and looks for more digits to handle floats (e.g., `12.34`).

### 3. Read Strings (`readString`)
**Lines 36-51:**
*   **Start:** Skips the opening quote.
*   **Loop:** Keeps reading until it hits the *matching* closing quote.
*   **Error Check (Line 46):** If we reach the end of the text (`EOF`) without finding a closing quote, throw an error ("Unterminated string").

### 4. Symbols (`readPunctuationOperator`)
**Lines 53-76:**
*   **Complex Logic:** It handles both 1-character and 2-character operators.
*   **Line 63 (`twoCharOp`):** It peeks ahead to see if `=` is followed by `>` (making `<>`).
*   **Order Matters:** We check for 2-char operators (like `>=`) *before* single ones (like `>`) to avoid incorrect tokenization.

---

## Summary of Execution Flow

1.  User inputs: `SELECT age`
2.  `tokenize()` starts loop.
3.  Sees `S` $\rightarrow$ calls `readIdentifier()`.
    *   `readIdentifier` consumes `S-E-L-E-C-T`.
    *   Checks keyword list: Yes, it is `SELECT`.
    *   Returns `Token(KEYWORD, 'SELECT')`.
4.  `tokenize()` gets space ` ` $\rightarrow$ skips.
5.  Sees `a` $\rightarrow$ calls `readIdentifier()`.
    *   `readIdentifier` consumes `a-g-e`.
    *   Checks keyword list: No.
    *   Returns `Token(IDENTIFIER, 'age')`.
6.  `tokenize()` hits end $\rightarrow$ Returns list `[SELECT, age, EOF]`.

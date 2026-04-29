// ...existing code...
Object.assign(Parser.prototype, {
  // parseInsert parses an INSERT statement.
  // Expected syntax:
  //   INSERT INTO <identifier> [(col1, col2, ...)] VALUES (exprList)[, (exprList)]*
  //       INSERT INTO emp (emp_id, name, age, dept, salary) VALUES
  // (102, 'Anita', 22, 'HR', 28000),
  // (103, 'Vikram', 25, 'IT', 35000),
  // (104, 'Sneha', 21, 'Finance', 27000);

  parseInsert() {
    this.eatKeyword("INSERT");
    this.eatKeyword("INTO");

    this.parseIdentifier(); // table name

    let columnCount = null;

    // Optional column list
    if (this.currentToken.value === "(") {
      this.eat(TokenType.PUNCTUATION);
      columnCount = this.parseIdentifierList();
      this.eat(TokenType.PUNCTUATION);
    }

    this.eatKeyword("VALUES");

    // One or more value tuples
    do {
      this.eat(TokenType.PUNCTUATION); // '('

      const valueCount = this.parseExpressionList();

      this.eat(TokenType.PUNCTUATION); // ')'

      // COUNT VALIDATION HERE
      if (columnCount !== null && columnCount !== valueCount) {
        throw this.error(
          `Column count (${columnCount}) does not match value count (${valueCount})`,
        );
      }

      if (this.currentToken.value === ",") {
        this.eat(TokenType.PUNCTUATION);
      } else {
        break;
      }
    } while (true);
  },

  // parseIdentifierList parses a comma-separated list of identifiers:
  //   identifier [, identifier]*
  parseIdentifierList() {
    let count = 0;

    this.parseIdentifier();
    count++;

    while (this.currentToken.value === ",") {
      this.eat(TokenType.PUNCTUATION);
      this.parseIdentifier();
      count++;
    }

    return count;
  },
});

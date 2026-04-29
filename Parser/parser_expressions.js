Object.assign(Parser.prototype, {
  // parseCondition:
  // Parses a condition which may be a single expression or multiple
  // expressions joined by logical operators `AND` / `OR`.
  // Example: expr AND expr OR expr
  parseCondition() {
    this.parseExpression();

    while (this.matchesKeyword("AND") || this.matchesKeyword("OR")) {
      // consume the logical operator and parse the RHS expression
      const operator = this.currentToken.value;
      this.eatKeyword(operator);
      this.parseExpression();
    }
  },

  // parseExpression:
  // Handles parenthesized conditions and binary operator expressions.
  // It supports recursion so expressions like `(a = 1) OR (b > 2 AND c < 3)` work.
  parseExpression() {
    // Parenthesized condition: ( ... )
    if (this.currentToken.value === "(") {
      this.eat(TokenType.PUNCTUATION);
      this.parseCondition();
      this.eat(TokenType.PUNCTUATION);
      return;
    }

    // Non-parenthesized: parse a single atom first
    this.parseAtom();

    // Then, while there's an operator, consume it and parse the RHS expression
    // This allows chaining binary operators (left-recursive behaviour handled
    // by the recursive call structure here).
    while (this.isOperator()) {
      this.eat(TokenType.OPERATOR);
      this.parseExpression();
    }
  },

  // parseAtom:
  // Parses the smallest units of an expression: identifiers, function calls,
  // string/number literals, and keywords like NULL/TRUE.
  parseAtom() {
    // Identifier (could be a column name or a function call)
    if (this.currentToken.type === TokenType.IDENTIFIER) {
      this.advance();

      // Function call: identifier ( args )  — supports `func(*)` and `func(expr)`
      if (this.currentToken.value === "(") {
        this.eat(TokenType.PUNCTUATION);

        if (this.currentToken.value === "*") {
          // COUNT(*) style
          this.advance();
        } else {
          // parse the expression inside the function call
          this.parseExpression();
        }

        this.eat(TokenType.PUNCTUATION);
      }
    } else if (this.currentToken.type === TokenType.LITERAL_STRING) {
      // String literal: 'text'
      this.advance();
    } else if (this.currentToken.type === TokenType.LITERAL_NUMBER) {
      // Numeric literal: 123, 4.56
      this.advance();
    } else if (this.matchesKeyword("NULL") || this.matchesKeyword("TRUE")) {
      // Keywords that act as values
      this.advance();
    } else {
      throw this.error(
        `Expected a value, but found '${this.currentToken.value}'`,
      );
    }
  },

  // parseExpressionList:
  // Parses a comma-separated list of expressions, e.g. for function args
  // or INSERT value lists: expr, expr, ...
  parseExpressionList() {
    let count = 0;

    this.parseExpression();
    count++;

    while (this.currentToken.value === ",") {
      this.eat(TokenType.PUNCTUATION);
      this.parseExpression();
      count++;
    }

    return count;
  },
  // isOperator:
  // Returns true if the current token should be treated as an operator
  // for expressions. This includes symbolic operators as well as keywords
  // that act like operators (`IS`, `LIKE`, `IN`).
  isOperator() {
    return (
      this.currentToken.type === TokenType.OPERATOR ||
      this.matchesKeyword("IS") ||
      this.matchesKeyword("LIKE") ||
      this.matchesKeyword("IN")
    );
  },
});

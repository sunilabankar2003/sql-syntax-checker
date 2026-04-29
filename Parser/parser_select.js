Object.assign(Parser.prototype, {
  parseSelect() {
    this.eatKeyword("SELECT");

    if (this.matchesKeyword("DISTINCT")) {
      this.eatKeyword("DISTINCT");
    }

    this.parseColumnList();

    this.eatKeyword("FROM");

    this.parseTable();

    while (this.isJoinStart()) {
      this.parseJoin();
    }

    if (this.matchesKeyword("WHERE")) {
      this.eatKeyword("WHERE");
      this.parseCondition();
    }

    if (this.matchesKeyword("GROUP")) {
      this.eatKeyword("GROUP");
      this.eatKeyword("BY");
      this.parseExpressionList();

      if (this.matchesKeyword("HAVING")) {
        this.eatKeyword("HAVING");
        this.parseCondition();
      }
    }

    if (this.matchesKeyword("ORDER")) {
      this.eatKeyword("ORDER");
      this.eatKeyword("BY");
      this.parseOrderBy();
    }

    if (this.matchesKeyword("LIMIT")) {
      this.eatKeyword("LIMIT");
      this.parseExpression();
    }
  },

  parseColumnList() {
    if (this.currentToken.value === "*") {
      this.advance();
      return;
    }

    this.parseExpression();

    while (this.currentToken.value === ",") {
      this.eat(TokenType.PUNCTUATION);
      this.parseExpression();
    }
  },

  parseTable() {
    this.parseIdentifier();

    if (this.matchesKeyword("AS")) {
      this.eatKeyword("AS");
      this.parseIdentifier();
    } else if (this.currentToken.type === TokenType.IDENTIFIER) {
      this.parseIdentifier();
    }
  },

  isJoinStart() {
    return (
      this.matchesKeyword("JOIN") ||
      this.matchesKeyword("INNER") ||
      this.matchesKeyword("LEFT") ||
      this.matchesKeyword("RIGHT") ||
      this.matchesKeyword("FULL") ||
      this.matchesKeyword("CROSS")
    );
  },

  parseJoin() {
    if (
      this.matchesKeyword("INNER") ||
      this.matchesKeyword("LEFT") ||
      this.matchesKeyword("RIGHT") ||
      this.matchesKeyword("FULL")
    ) {
      const type = this.currentToken.value;
      this.advance();

      if (this.matchesKeyword("OUTER")) {
        this.eatKeyword("OUTER");
      }
    } else if (this.matchesKeyword("CROSS")) {
      this.eatKeyword("CROSS");
    }

    this.eatKeyword("JOIN");

    this.parseTable();

    if (this.matchesKeyword("ON")) {
      this.eatKeyword("ON");
      this.parseCondition();
    }
  },

  parseOrderBy() {
    do {
      this.parseExpression();

      if (this.matchesKeyword("ASC")) {
        this.eatKeyword("ASC");
      } else if (this.matchesKeyword("DESC")) {
        this.eatKeyword("DESC");
      }

      if (this.currentToken.value === ",") {
        this.eat(TokenType.PUNCTUATION);
      } else {
        break;
      }
    } while (true);
  },
});

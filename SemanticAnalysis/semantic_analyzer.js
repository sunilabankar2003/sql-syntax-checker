class SemanticAnalyzer {
  constructor(tokens) {
    this.tokens = tokens;
    this.position = 0;
    this.currentToken = this.tokens[0];
  }

  analyze() {
    console.log("Starting Semantic Analysis...");
    this.position = 0;
    this.currentToken = this.tokens[0];

    const selectTokens = this.collectClause("SELECT", ["FROM"]);
    const fromTokens = this.collectClause("FROM", [
      "WHERE",
      "GROUP",
      "ORDER",
      "LIMIT",
      ";",
      "EOF",
    ]);
    const groupByTokens = this.collectClause("GROUP", [
      "HAVING",
      "ORDER",
      "LIMIT",
      ";",
      "EOF",
    ]);
    const havingTokens = this.collectClause("HAVING", [
      "ORDER",
      "LIMIT",
      ";",
      "EOF",
    ]);

    if (groupByTokens.length > 0) {
      this.checkGroupByLogic(selectTokens, groupByTokens, havingTokens);
    }

    console.log("Semantic Analysis Passed!");
    return true;
  }

  checkGroupByLogic(selectList, groupList, havingList) {
    const validGroups = this.extractSimpleColumns(groupList);
    console.log("Allowed Group Columns:", validGroups);

    this.validateClauseAgainstGroups(selectList, validGroups, "SELECT");

    this.validateClauseAgainstGroups(havingList, validGroups, "HAVING");
  }

  validateClauseAgainstGroups(tokenList, validGroups, clauseName) {
    let inAggregate = false;
    let parenDepth = 0;

    for (let i = 0; i < tokenList.length; i++) {
      const t = tokenList[i];

      if (t.type === "IDENTIFIER" || t.type === "KEYWORD") {
        const val = t.value.toUpperCase();
        if (["COUNT", "SUM", "AVG", "MIN", "MAX"].includes(val)) {
          inAggregate = true;
          continue;
        }
      }

      if (t.value === "(" && inAggregate) {
        parenDepth++;
      }
      if (t.value === ")" && inAggregate) {
        parenDepth--;
        if (parenDepth === 0) {
          inAggregate = false;
        }
      }

      if (t.type === "IDENTIFIER") {
        if (inAggregate) continue;

        if (!validGroups.includes(t.value)) {
          throw new Error(
            `Semantic Error: Column '${t.value}' in ${clauseName} must be in GROUP BY or used in an aggregate function.`,
          );
        }
      }
    }
  }

  extractSimpleColumns(tokenList) {
    let cols = [];
    for (let t of tokenList) {
      if (t.type === "IDENTIFIER") {
        cols.push(t.value);
      }
    }
    return cols;
  }

  collectClause(startKeyword, endKeywords) {
    let found = false;
    let clauseTokens = [];

    for (let i = 0; i < this.tokens.length; i++) {
      const t = this.tokens[i];

      if (!found) {
        if (t.type === "KEYWORD" && t.value.toUpperCase() === startKeyword) {
          found = true;
        }
        continue;
      }

      if (t.type === "KEYWORD" && endKeywords.includes(t.value.toUpperCase())) {
        break;
      }
      if (t.type === "EOF") break;

      clauseTokens.push(t);
    }

    return clauseTokens;
  }
}

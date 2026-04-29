Object.assign(Parser.prototype, {

    parseUpdate() {
        this.eatKeyword('UPDATE');

        this.parseIdentifier();

        this.eatKeyword('SET');

        this.parseAssignmentList();

        if (this.matchesKeyword('WHERE')) {
            this.eatKeyword('WHERE');
            this.parseCondition();
        }
    },

    parseAssignmentList() {
        this.parseAssignment();
        while (this.currentToken.value === ',') {
            this.eat(TokenType.PUNCTUATION);
            this.parseAssignment();
        }
    },

    parseAssignment() {
        this.parseIdentifier();
        this.eat(TokenType.OPERATOR);
        this.parseExpression();
    }
});

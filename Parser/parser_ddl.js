Object.assign(Parser.prototype, {

    parseCreate() {
        this.eatKeyword('CREATE');

        if (this.matchesKeyword('TABLE')) {
            this.eatKeyword('TABLE');
            this.parseIdentifier();

            this.eat(TokenType.PUNCTUATION);
            this.parseColumnDefinitions();
            this.eat(TokenType.PUNCTUATION);
        }
        else if (this.matchesKeyword('DATABASE')) {
            this.eatKeyword('DATABASE');
            this.parseIdentifier();
        }
        else {
            throw this.error("Only CREATE TABLE or DATABASE is supported.");
        }
    },

    parseDrop() {
        this.eatKeyword('DROP');

        if (this.matchesKeyword('TABLE')) {
            this.eatKeyword('TABLE');
        } else if (this.matchesKeyword('DATABASE')) {
            this.eatKeyword('DATABASE');
        }

        this.parseIdentifier();
    },

    parseAlter() {
        this.eatKeyword('ALTER');
        this.eatKeyword('TABLE');
        this.parseIdentifier();

        if (this.matchesKeyword('ADD')) {
            this.eatKeyword('ADD');
            if (this.matchesKeyword('COLUMN')) this.eatKeyword('COLUMN');

            this.parseColumnDefinition();
        }
        else if (this.matchesKeyword('DROP')) {
            this.eatKeyword('DROP');
            if (this.matchesKeyword('COLUMN')) {
                this.eatKeyword('COLUMN');
            }
            this.parseIdentifier();
        }
    },

    parseColumnDefinitions() {
        this.parseColumnDefinition();
        while (this.currentToken.value === ',') {
            this.eat(TokenType.PUNCTUATION);
            this.parseColumnDefinition();
        }
    },

    parseColumnDefinition() {
        this.parseIdentifier();
        this.parseDataType();
    },

    parseDataType() {
        this.advance();

        if (this.currentToken.value === '(') {
            this.eat(TokenType.PUNCTUATION);
            this.eat(TokenType.LITERAL_NUMBER);
            this.eat(TokenType.PUNCTUATION);
        }
    }
});

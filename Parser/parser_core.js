class Parser {
    constructor(tokens) {
        this.tokens = tokens;
        this.position = 0;
        this.currentToken = this.tokens[0];
    }


    parse() {
        if (this.currentToken.type == TokenType.EOF) {
            return { success: true }
        }

        this.parseStatement();

        if (this.currentToken.value === ';') {
            this.advance();
        }

        if (this.currentToken.type !== TokenType.EOF) {
            throw this.error(`Unexpected termination/text at the end:'${this.currentToken.value}'`)
        }

        return { success: true }
    }

    parseStatement() {
        const command = this.currentToken.value.toUpperCase();

        if (command === 'SELECT') {
            this.parseSelect();
        } else if (command === 'INSERT') {
            this.parseInsert();
        } else if (command === 'UPDATE') {
            this.parseUpdate();
        } else if (command === 'DELETE') {
            this.parseDelete();
        } else if (command === 'CREATE' || command === 'DROP' || command === 'ALTER') {
            if (command === 'CREATE') this.parseCreate();
            else if (command === 'DROP') this.parseDrop();
            else if (command === 'ALTER') this.parseAlter();
        } else {
            throw this.error(`Unknown command: '${command}'. Expected SELECT, INSERT, UPDATE, DELETE, etc.`);
        }
    }

    advance() {
        this.position++;
        if (this.position < this.tokens.length) {
            this.currentToken = this.tokens[this.position];
        }
    }

    eat(type) {
        if (this.currentToken.type === type) {
            this.advance();
        } else {
            throw this.error(`Expected Token '${type}' , but got '${this.currentToken.type}'`)
        }
    }

    eatKeyword(keyword) {
        if (this.currentToken.type === TokenType.KEYWORD &&
            this.currentToken.value.toUpperCase() === keyword) {
            this.advance();
        } else {
            throw this.error(`Expected keyword '${keyword}', but found '${this.currentToken.value}'`);
        }
    }

    matchesKeyword(keyword) {
        return this.currentToken.type === TokenType.KEYWORD &&
            this.currentToken.value.toUpperCase() === keyword;
    }

    error(message) {
        return new Error(`Error at line ${this.currentToken.line} and coloumn ${this.currentToken.coloumn}:${message}`);
    }

    parseIdentifier() {
        if (this.currentToken.type === TokenType.IDENTIFIER) {
            this.advance();
        } else {
            throw this.error(`Expected a name (Identifier), but found '${this.currentToken.value}'`);
        }
    }
}
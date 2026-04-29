Object.assign(Lexer.prototype, {
    readIdentifier() {
        const startLine = this.line; 
        const startColoumn = this.coloumn;
        let value = '';

        while (this.position < this.query.length && this.isAlphaNumeric(this.peek())) {
            value += this.advance();
        }

        const upperValue = value.toUpperCase();
        const type = this.keywords.has(upperValue) ? TokenType.KEYWORD : TokenType.IDENTIFIER;

        return new Token(type, value, startLine, startColoumn)
    },

    readNumber() {
        const startLine = this.line;
        const startColoumn = this.coloumn;
        let value = '';

        while (this.position < this.query.length && this.isDigit(this.peek())) {
            value += this.advance();
        }
        if (this.position < this.query.length && this.peek() === ".") {
            value += this.advance();
            if (this.position < this.query.length && this.isDigit(this.peek())) {
                while (this.position < this.query.length && this.isDigit(this.peek())) {
                    value += this.advance();
                }
            }
        }
        return new Token(TokenType.LITERAL_NUMBER, value, startLine, startColoumn)
    },

    readString(quoteChar) {
        const startLine = this.line;
        const startColoumn = this.coloumn;
        this.advance();
        let value = '';
        while (this.position < this.query.length && this.peek() != quoteChar) {
            value += this.advance();
        }

        if (this.position >= this.query.length) {
            throw new Error(`Unterminated starting at line ${startLine} and coloumn ${startColoumn}`);
        }

        this.advance();
        return new Token(TokenType.LITERAL_STRING, value, startLine, startColoumn)
    },

    readPunctuationOperator() {
        const startLine = this.line;
        const startColoumn = this.coloumn;
        const char = this.advance();

        if (char === ',' || char === ';' || char === '(' || char === ')') {
            return new Token(TokenType.PUNCTUATION, char, startLine, startColoumn)
        }

        const nextChar = this.peek();
        const twoCharOp = char + nextChar;

        const multiCharOps = new Set(['>=', '<=', '<>', '!='])

        if (multiCharOps.has(twoCharOp)) {
            this.advance();
            return new Token(TokenType.OPERATOR, twoCharOp, startLine, startColoumn)
        }

        const singleOps = new Set(['=', '>', '<', '*', '/', '+', '-']);
        if (singleOps.has(char)) {
            return new Token(TokenType.OPERATOR, char, startLine, startColoumn)
        }
    }


})
const TokenType = {
    KEYWORD: "KEYWORD",
    IDENTIFIER: "IDENTIFIER",
    OPERATOR: "OPERATOR",
    LITERAL_STRING: "LITERAL_STRING",
    LITERAL_NUMBER: "LITERAL_NUMBER",
    EOF: "EOF"
}

class Token {
    constructor(type, value, line, coloumn) {
        this.type = type;
        this.value = value;
        this.line = line;
        this.coloumn = coloumn;
    }
}

class Lexer {
    constructor(query) {
        this.query = query;
        this.position = 0;
        this.line = 1;
        this.coloumn = 1;
        this.keywords = new Set(['SELECT', 'FROM', 'WHERE', 'GROUP', 'BY', 'HAVING',
            'ORDER', 'ASC', 'DESC', 'AND', 'OR', 'NOT', 'NULL',
            'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE',
            'CREATE', 'TABLE', 'DROP', 'ALTER', 'INDEX', 'VIEW', 'DATABASE',
            'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER', 'ON',
            'CROSS', 'UNION', 'ALL', 'LIMIT', 'OFFSET', 'FETCH', 'TOP',
            'DISTINCT', 'AS', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END',
            'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'CONSTRAINT',
            'DEFAULT', 'CHECK', 'UNIQUE', 'AUTO_INCREMENT',
            'INT', 'INTEGER', 'VARCHAR', 'CHAR', 'TEXT',
            'DATE', 'DATETIME', 'BOOLEAN', 'BOOL',
            'FLOAT', 'DOUBLE', 'DECIMAL', 'NUMERIC']);
    }
 
    peek() {
        return this.query[this.position];
    }

    peeknext() {
        if (this.position + 1 >= this.query.length) return null;
        return this.query[this.position + 1];
    }

    advance() {
        if (this.position >= this.query.length) return null;

        const char = this.query[this.position];
        this.position++;

        if (char == '\n') {
            this.line++;
            this.coloumn++;
        } else {
            this.coloumn++;
        }
        return char;
    }

    isWhitespace(char) {
        return char == " " || char == '\t' || char == '\n' || char == '\r';
    }
    isAlpha(char) {
        return (char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z') || char === '_';
    }
    isDigit(char) {
        return char >= '0' && char <= '9';
    }
    isAlphaNumeric(char) {
        if (!char) return false;
        return this.isAlpha(char) || this.isDigit(char);
    }

    tokenize() {
        const tokens = [];
        while (this.position < this.query.length) {
            const char = this.peek();
            if (this.isWhitespace(char)) {
                this.advance();
                continue;
            }
            if (this.isAlpha(char)) {
                tokens.push(this.readIdentifier());
                continue;
            }
            if (this.isDigit(char)) {
                tokens.push(this.readNumber());
                continue;
            }
            if (char === "'" || char === '"') {
                tokens.push(this.readString(char));
                continue;
            }

            const token = this.readPunctuationOperator();
            if (token) tokens.push(token);
        }
        tokens.push(new Token(TokenType.EOF, '', this.line, this.coloumn));
        return tokens;
    }

}

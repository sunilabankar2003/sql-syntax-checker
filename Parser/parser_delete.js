Object.assign(Parser.prototype, {

    parseDelete() {
        this.eatKeyword('DELETE');

        if (this.matchesKeyword('FROM')) {
            this.eatKeyword('FROM');
        }

        this.parseIdentifier();

        if (this.matchesKeyword('WHERE')) {
            this.eatKeyword('WHERE');
            this.parseCondition();
        }
    }
});

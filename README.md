# SQL Syntax Checker

A browser-based SQL syntax checker built with plain JavaScript. It tokenizes a SQL query, parses the token stream, and runs a small semantic validation pass for `GROUP BY` queries without requiring a database connection.

## Features

- Runs entirely in the browser
- No backend, database, build step, or external JavaScript libraries required
- Custom lexer for SQL keywords, identifiers, literals, operators, and punctuation
- Parser support for common SQL statement types
- Basic semantic analysis for `GROUP BY`, aggregate functions, and `HAVING`
- Simple UI for entering a query and viewing validation results

## Supported SQL

The checker currently supports a practical subset of SQL:

- `SELECT` queries with `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`, `DISTINCT`, aliases, and joins
- `INSERT INTO ... VALUES ...`
- `UPDATE ... SET ... WHERE ...`
- `DELETE FROM ... WHERE ...`
- Basic DDL statements:
  - `CREATE TABLE`
  - `CREATE DATABASE`
  - `DROP TABLE`
  - `DROP DATABASE`
  - `ALTER TABLE ADD`
  - `ALTER TABLE DROP`
- Expressions with identifiers, numeric literals, string literals, function calls, parentheses, and operators
- Logical conditions using `AND` and `OR`

## Quick Start

1. Clone or download this repository.
2. Open `index.html` in a web browser.
3. Type a SQL query in the text area.
4. Click **Check Syntax**.

No installation is required.

## Example Queries

```sql
SELECT name, age FROM students WHERE age > 20;
```

```sql
SELECT dept, COUNT(*) FROM employees GROUP BY dept HAVING COUNT(*) > 2;
```

```sql
INSERT INTO employees (id, name, age) VALUES (1, 'Anita', 22);
```

```sql
UPDATE employees SET salary = 35000 WHERE id = 1;
```

```sql
CREATE TABLE students (id INT, name VARCHAR(50), age INT);
```

## Project Structure

```text
.
|-- index.html
|-- style.css
|-- main.js
|-- Lexer/
|   |-- lexer_core.js
|   `-- lexer_rules.js
|-- Parser/
|   |-- parser_core.js
|   |-- parser_select.js
|   |-- parser_insert.js
|   |-- parser_update.js
|   |-- parser_delete.js
|   |-- parser_ddl.js
|   `-- parser_expressions.js
|-- SemanticAnalysis/
|   |-- semantic_analyzer.js
|   `-- parse_insert.js
`-- Study_Materials/
    `-- parser and lexer explanation notes
```

## How It Works

1. `main.js` reads the SQL query from the page.
2. `Lexer` converts the query into tokens.
3. `Parser` checks whether the token sequence follows supported SQL syntax.
4. `SemanticAnalyzer` performs extra checks, such as ensuring non-aggregate selected columns appear in the `GROUP BY` clause.
5. The UI shows either a success message or an error with line and column information.

## Limitations

This project is a learning-focused SQL checker, not a complete SQL engine. It does not execute queries, connect to a database, validate table schemas, or support every SQL dialect feature. Some advanced SQL syntax, nested queries, and complex expressions may not be recognized.

## Development Notes

- Keep script order in `index.html` intact because parser modules extend the `Parser.prototype`.
- Add new keywords in `Lexer/lexer_core.js` before parsing them.
- Add grammar support in the relevant parser module.
- Add semantic rules in `SemanticAnalysis/semantic_analyzer.js` when validation depends on query meaning rather than only syntax.

## License

No license has been specified yet.

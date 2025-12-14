<!-- - 1️⃣ CommonJS (Node.js default)

- Uses:
  module.exports
  require()

- 1 Export ONE thing

  module.exports = 3000;
  const PORT = require("./config");

- 2 Export multiple things (OBJECT)

  module.exports = {
  PORT: 3000,
  DB_URL: "mongodb://localhost"
  };

  const { PORT, DB_URL } = require("./config");

`{ PORT } = require("./config")` | `3000`
|`PORT = require("./config")` | `{ PORT: 3000 }`

- 🧩 Real-world analogy

Think of config as a box 📦
require("./config") → gives you the whole box
{ PORT } = require("./config") → takes only the PORT item from the box

- npx (Node Package eXecute) is a command-line tool bundled with npm (since version 5.2.0) that lets you run Node.js packages and executables directly from the npm registry without globally installing them, -->

# 📦 CommonJS & npx – Complete Guide

This README explains the **CommonJS module system** used in Node.js and the **npx command-line tool**, with **working code examples** and a **real-world analogy**.

---

## 📌 CommonJS (Node.js Default)

CommonJS is the default module system in **Node.js**.

### 🔹 Core Concepts

- Uses `module.exports` to export values
- Uses `require()` to import values
- Supports exporting:
  - A **single value**
  - **Multiple values** as an object

---

## 1️⃣ Exporting a Single Value

```js
module.exports = 3000;
const PORT = require('./config');
console.log(PORT); // 3000
```

## 2️⃣ Exporting Multiple Values (Object)

```js
module.exports = {
  PORT: 3000,
  DB_URL: 'mongodb://localhost',
};

const { PORT, DB_URL } = require('./config');

console.log(PORT); // 3000
console.log(DB_URL); // mongodb://localhost
```

## 📊 Comparison Table

```js
| Import Statement                       | Output           |
| -------------------------------------- | ---------------- |
| `const { PORT } = require("./config")` | `3000`           |
| `const PORT = require("./config")`     | `{ PORT: 3000 }` |
```

## 🧩 Real-World Analogy

- Think of config.js as a box 📦

```js
equire("./config") → gets the entire box

{ PORT } = require("./config") → takes only the PORT item from the box
```

```js
| Feature             | CommonJS         | ES Modules |
| ------------------- | ---------------- | ---------- |
| Default in Node.js  | ✅ Yes            | ❌ No       |
| Uses                | `require()`      | `import`   |
| Export keyword      | `module.exports` | `export`   |
| Import keyword      | `require()`      | `import`   |
| Synchronous loading | ✅ Yes            | ❌ No       |
| Static analysis     | ❌ No             | ✅ Yes      |
| Browser support     | ❌ No             | ✅ Yes      |

```

## 🚀 What is npx?

- npx (Node Package eXecute)

- npx is a command-line tool bundled with npm (since v5.2.0) that lets you run Node.js packages without installing them globally.

## ✅ Why Use npx?

- No global installation needed
- Always uses the latest version
- Perfect for one-time commands

## ORM (Object–Relational Mapping) — Explained in Detail

- ORM is a programming technique that lets you interact with a relational database using objects instead of writing raw SQL queries. It bridges the gap between object-oriented programming (OOP) and relational databases.

## 1. The Core Problem ORM Solves

### Object-Oriented World

- Classes
- Objects
- Inheritance
- Encapsulation

### Relational Database World

- Tables
- Rows
- Columns
- Foreign keys
- Joins

- These two worlds don’t naturally fit together. ORM handles this mismatch.

## 2. What ORM Actually Does

### ORM:

- Maps classes → tables
- Maps objects → rows
- Maps properties → columns
- Handles CRUD operations automatically

## Example Mapping

```js
| OOP Concept | Database Concept |
| ----------- | ---------------- |
| Class       | Table            |
| Object      | Row              |
| Property    | Column           |
| Association | Foreign Key      |

```

## 1️⃣ WITHOUT ORM (Raw SQL – What YOU Must Do)

### Code(TypeScript + SQL);

```js
const email = 'test@gmail.com';

const result = await db.query('SELECT * FROM users WHERE email = ?', [email]);

const user = result.rows[0];
```

### What is happening (Step-by-Step)

```js
Your code
  ↓
You write SQL manually
  ↓
You add ? placeholder yourself
  ↓
You pass values array yourself
  ↓
DB executes SQL
  ↓
You manually read rows

```

### YOU are responsible for:

- Writing correct SQL
- Using ? properly
- Preventing SQL injection
- Mapping rows → objects
- ⚠️ If you forget ? and use ${email} → hacked

## 2️⃣ WITH ORM (What YOU Write)

### Code (Clean & Safe)

```js
const email = 'test@gmail.com';

const user = await User.findOne({
  where: { email },
});
```

### What YOU see

```js
No SQL
No ?
No db.query
No row mapping
```

- ✔ Simple
- ✔ Safe
- ✔ Clean

## 3️⃣ WITH ORM — INTERNAL WORKING (IMPORTANT PART)

### 🔹 Step 1 — Your Code

```js
User.findOne({ where: { email } });
```

### At this point:

- Only JavaScript objects
- No SQL exists yet

### 🔹 Step 2 — ORM Knows Model Info

- From your model definition:

```js
class User {
  email: string;
}
```

- ORM already knows:

```js
Model  → User
Table  → users
Field  → email

```

### 🔹 Step 3 — ORM Query Builder

- ORM converts your object into an internal structure:

```js
{
  table: 'users',
  where: [
    { column: 'email', operator: '=', value: 'test@gmail.com' }
  ],
  limit: 1
}

⚠️ Still NOT SQL
✔ Structured data
```

### data

🔹 Step 4 — ORM Creates SQL TEMPLATE

```js
SELECT * FROM users WHERE email = ? LIMIT 1;
```

❗ Important:

Value is NOT inserted
? is a placeholder

### 🔹 Step 5 — ORM Separates VALUES

```js
values = ['test@gmail.com'];

- Now ORM has:

SQL template + values array

```

### 🔹 Step 6 — ORM Calls DB Driver

```js
driver.execute('SELECT * FROM users WHERE email = ? LIMIT 1;', ['test@gmail.com']);

- This is a prepared statement.
```

### 🔹 Step 7 — Database Executes

```js
email = 'test@gmail.com';
```

- ✔ Data treated as text
- ✔ Logic unchanged
- ✔ Injection impossible

### 🔹 Step 8 — Result Comes Back

```js
{
  "id": 1,
  "email": "test@gmail.com"
}
```

### 🔹 Step 9 — ORM Maps Row → Object

```js
User {
  id: 1,
  email: "test@gmail.com"
}
```

## 🔐 BASIC RULE (MEMORIZE THIS)

### 1️⃣ NOT SAFE (❌) — WHY?

#### Example 1: String interpolation

```js
const query = `SELECT * FROM users WHERE email = '${email}'`;
```

#### ❌ WHY NOT SAFE?

Because:

- ${email} is replaced before SQL runs
- User input becomes part of SQL text
- SQL cannot tell input from logic

#### Attacker input:

- ' OR '1'='1

#### Final SQL:

```js
SELECT * FROM users WHERE email = '' OR '1'='1';
```

#### Result:

- '1'='1' is always true
- All users returned
- Security broken ❌
- 👉 User input escaped quotes and became SQL logic

## 2️⃣ SAFE (✅) — Prepared Statements

```js
db.query('SELECT * FROM users WHERE email = ?', [email]);
```

#### ✅ WHY SAFE?

Because:

- SQL structure is fixed first
- Input is sent separately
- Database treats input as text only

```js
Even if input is:

' OR '1'='1

SQL becomes:

email = "' OR '1'='1"

✔ No logic change
✔ Injection impossible
```

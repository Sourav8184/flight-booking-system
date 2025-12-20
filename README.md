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
| Feature               | CommonJS (CJS)   | ES Modules (ESM)|
|-----------------------|------------------|-----------------|
| Default in Node.js    | Yes              | No              |
| Uses                  | `require()`      | `import`        |
| Export keyword        | `module.exports` | `export`        |
| Import keyword        | `require()`      | `import`        |
| Synchronous loading   | Yes              | No              |
| Static analysis       | No               | Yes             |
| Browser support       | No               | Yes             |
```

## 🚀 What is npx?

- npx (Node Package eXecute)

- npx is a command-line tool bundled with npm (since v5.2.0) that lets you run Node.js packages without installing them globally.

## ✅ Why Use npx?

- No global installation needed
- Always uses the latest version
- Perfect for one-time commands

## 🧩 ORM (Object–Relational Mapping) — Explained in Detail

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

# ✅Setup:

## 0️⃣ Prerequisites (Before Anything Else)

**Ensure the following are installed or running on your system:**

- **Node.js** (LTS recommended)
- **npm**
- **Database** (any one of the following):
  - MySQL / MariaDB
  - PostgreSQL
  - SQLite
  - MSSQL

## 1️⃣ Clone the GitHub Repository

```bash
git clone <repo-url>
cd <project-folder>
```

## 2️⃣ Install Project Dependencies

```bash
npm install
```

### What happens here?

- Installs all dependencies listed in `package.json`
- Creates the `node_modules/` directory
- Installs ORM tools and database-related packages (e.g., `sequelize`, `sequelize-cli`, and database drivers) if they are listed as dependencies

## 3️⃣ Setup Environment Variables (.env)

Create a `.env` file at the project root:

```bash
DB_PORT=3306
DB_HOST=localhost
DB_PORT=3306
DB_NAME=my_database
DB_USER=root
DB_PASSWORD=password
DB_DIALECT=mysql
```

### Why `.env`?

- Keeps sensitive information (credentials, secrets) out of source code
- Allows different configurations for development, staging, and production environments
- Used by Sequelize configuration to load database connection settings

## 4️⃣ Install Sequelize ORM (ONLY IF NOT INSTALLED)

- ⚠️ Skip this step if sequelize already exists in package.json.

```bash
npm install --save sequelize
```

### What is Sequelize?

- An **ORM (Object Relational Mapper)** for Node.js
- Converts **JavaScript objects ↔ SQL tables**
- Handles:
  - Database queries
  - Table relationships
  - Migrations
  - Schema management

## 5️⃣ Install Database Driver (VERY IMPORTANT) (ONLY IF NOT INSTALLED)

- ⚠️ Skip this step if mysql2 (or the relevant database driver) already exists in package.json
- Sequelize requires a database-specific driver to communicate with the database.

### Example: MySQL

- ⚠️ Install only the driver that matches your database dialect.

```bash
npm install --save mysql2
```

### Other Database Drivers

- **PostgreSQL** → `pg`
- **SQLite** → `sqlite3`
- **MSSQL** → `tedious`

### Why is this required?

- Sequelize does **not** communicate with databases directly
- Database drivers handle **database-specific protocols**
- The correct driver enables Sequelize to:
  - Establish database connections
  - Execute SQL queries
  - Handle transactions and data types correctly

## 6️⃣ Install Sequelize CLI (Development Tool)

- ⚠️ Skip this step if sequelize-cli already exists in devDependencies.

```bash
npm install --save-dev sequelize-cli
npm install -g sequelize-cli (Or install globally (optional))
```

### What does `sequelize-cli` do?

- Creates the standard Sequelize project structure
- Generates:
  - Models
  - Migrations
  - Seeders
- Runs database commands such as:
  - `db:migrate`
  - `db:seed`

## 7️⃣ Initialize Sequelize Project

⚠️ **IMPORTANT**

- Run this command only if the Sequelize folders do not already exist.
- Run this command **inside your actual source folder** (for example: `src/`).

```bash
cd src
npx sequelize init

📁 What Gets Created

src/
│
├── config/
│   └── config.json
│
├── models/
│   └── index.js
│
├── migrations/
│
├── seeders/

```

ℹ️ This step does not install anything.
It only generates the Sequelize folder structure.

## 8️⃣ Configure Database (`config/config.json`)

After initializing Sequelize, a default configuration file is created at:

```text
src/config/config.json

Default configuration example:

{
  "development": {
    "username": "root",
    "password": null,
    "database": "database_development",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}

```

### ✅ Best Practice: Use `.env` for Database Configuration

Instead of hardcoding database credentials in `config.json`, use environment variables.

Rename `config/config.json` to `config/config.js` and update it as follows:

```js
require('dotenv').config();

module.exports = {
  development: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
  },
};
```

## ✅ Final Clarification (Important)

- Running `npm install` is **sufficient for existing GitHub projects**
- Steps **4, 5, and 6** are **one-time setup steps** and are already reflected in `package.json`
- **Do not reinstall** dependencies that are already listed in `package.json`
- Ensure the **database server is running** before executing Sequelize migrations

### Sequelize CLI Commands Reference

```js

| Category           | Command                                      | Description                                         |
| ------------------ | -------------------------------------------- | --------------------------------------------------- |
| **Migrations**     | `sequelize db:migrate`                       | Run all pending migrations                          |
|                    | `sequelize db:migrate:schema:timestamps:add` | Add timestamps to the SequelizeMeta migration table |
|                    | `sequelize db:migrate:status`                | Show the status of all migrations (up/down)         |
|                    | `sequelize db:migrate:undo`                  | Revert the most recent migration                    |
|                    | `sequelize db:migrate:undo:all`              | Revert all executed migrations                      |
| **Seeders**        | `sequelize db:seed`                          | Run a specific seeder                               |
|                    | `sequelize db:seed:all`                      | Run all seeders                                     |
|                    | `sequelize db:seed:undo`                     | Undo the most recent seeder                         |
|                    | `sequelize db:seed:undo:all`                 | Undo all seeders                                    |
| **Database**       | `sequelize db:create`                        | Create the database defined in config               |
|                    | `sequelize db:drop`                          | Drop the database defined in config                 |
| **Initialization** | `sequelize init`                             | Initialize Sequelize project structure              |
|                    | `sequelize init:config`                      | Initialize configuration files                      |
|                    | `sequelize init:migrations`                  | Initialize migrations folder                        |
|                    | `sequelize init:models`                      | Initialize models folder                            |
|                    | `sequelize init:seeders`                     | Initialize seeders folder                           |
| **Generators**     | `sequelize migration:generate`               | Generate a new migration file                       |
|                    | `sequelize model:generate`                   | Generate a model and its migration                  |
|                    | `sequelize seed:generate`                    | Generate a new seed file                            |


```

## What Exactly Happens When You Run It

When you run:

```js
npx sequelize db:create
```

### Sequelize CLI does the following:

- Reads database configuration from:
  - `config/config.js` or `config/config.json`
  - Environment variables defined in `.env`
- Connects to the database server (MySQL / PostgreSQL / SQLite / MSSQL)
- Executes a `CREATE DATABASE` command
- Stops execution once the database is created

---

### What This Command Does **NOT** Do

- ❌ Does **not** create tables
- ❌ Does **not** run migrations
- ❌ Does **not** insert any data

When you run:

- 👉 To generate a new database model and its corresponding migration file automatically.

```js
npx sequelize model:generate --name User --attributes email:string,password:string

```

### What This Command Does

When you run `sequelize model:generate`, Sequelize CLI:

- Creates a **model file** in the `models/` folder
- Creates a **migration file** in the `migrations/` folder
- Prepares the structure required to create a table in the database

Correct Concept (Clean & Accurate)

- ✅ Model = JavaScript (application-level) constraints & structure
- ✅ Migration = Database-level schema & constraints

📌 **Important:**

- This command does **NOT** create the table immediately.

Tables are created later by running:

```bash
npx sequelize db:migrate
```

## What Problem Migrations Solve (Real Scenario)

#### Without Migrations ❌

- Dev A creates table manually
- Dev B forgets a column
- Production DB differs from local
- App crashes

#### With Migrations ✅

- Schema changes are written once
- Committed to Git
- Everyone runs the same steps
- DBs stay in sync

## Migration vs Model (Critical Difference)

```js
Model (Application Layer)

const User = sequelize.define('User', {
  email: DataTypes.STRING
});

- Used by application
- Represents data shape
- ORM-level abstraction

Migration (Database Layer)

queryInterface.createTable('Users', {
  email: Sequelize.STRING
});

- Used by Sequelize CLI
- Alters database tables
- DB-level abstraction

👉 Model ≠ Database
👉 Migration = actual DB change
```

### 4️⃣ Migration File Structure (Anatomy)

```js
module.exports = {
  async up(queryInterface, Sequelize) {
    // APPLY change
  },

  async down(queryInterface, Sequelize) {
    // REVERT change
  }
};


up() Function

- Runs when you execute db:migrate
- Moves DB forward

down() Function

- Runs when you undo migration
- Rolls DB backward
```

### Full Example — Creating flights Table

- Migration File

```js
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Flights', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      flightNumber: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      source: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      destination: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Flights');
  },
};
```

### What is a Seeder in Sequelize?

- A seeder is a file that inserts data into database tables.

#### 🔹 In One Line

- Migration → creates or changes tables
- Seeder → puts data inside those tables

```js
| Migration        | Seeder         |
| ---------------- | -------------- |
| DB structure     | DB data        |
| Tables / columns | Rows / records |
| `createTable()`  | `bulkInsert()` |
| Rarely changed   | Can be re-run  |
```

#### Seeder File Structure

```js
module.exports = {
  async up(queryInterface, Sequelize) {
    // insert data
  },

  async down(queryInterface, Sequelize) {
    // remove data
  },
};
```

#### Simple Example — Airports Seeder

```js
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Airports', [
      {
        code: 'DEL',
        name: 'Indira Gandhi International Airport',
        city: 'Delhi',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        code: 'BOM',
        name: 'Chhatrapati Shivaji Maharaj Airport',
        city: 'Mumbai',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Airports', null, {});
  },
};
```

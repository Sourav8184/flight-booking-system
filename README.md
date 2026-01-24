# ✈️ Flight Booking System

Complete flight, airplane, airport, city, and seat management microservice.

**Port:** 3000 | **Database:** Shared MySQL (Flights DB) | **ORM:** Sequelize

---

## 📋 Table of Contents

- [Service Overview](#service-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Installation & Setup](#installation--setup)
- [Configuration](#configuration)
- [API Endpoints](#api-endpoints)
- [Usage Examples](#usage-examples)
- [Database Schema](#database-schema)
- [Flight Filtering](#flight-filtering)
- [Seat Management](#seat-management)
- [Integration Guide](#integration-guide)
- [Testing](#testing)

---

## Service Overview

**Flight Booking System** manages all flight-related data including flights, airplanes, airports, cities, and seats. It provides public endpoints for browsing flights and admin-protected endpoints for creating/updating flight resources.

### Key Responsibilities

✅ Airplane CRUD operations (admin only)  
✅ City management (admin only)  
✅ Airport management (admin only)  
✅ Flight creation and management (admin only)  
✅ Real-time seat availability tracking  
✅ Flight search with dynamic filters  
✅ Seat allocation and inventory management

---

## Features

### 1. Airplane Management

- Create, read, update, delete airplanes
- Track model number and capacity
- Soft deletion support

### 2. City Management

- Create, read, update, delete cities
- City-airport associations
- Geography-based flight organization

### 3. Airport Management

- Create, read, update, delete airports
- Airport codes (JFK, LAX, etc.)
- City associations
- Address tracking

### 4. Flight Management

- Complete CRUD operations
- Flight number uniqueness
- Departure/arrival time management
- Dynamic pricing
- Real-time seat tracking
- Flight filtering by departure, arrival, date

### 5. Seat Management

- Automatic seat creation for flights
- Seat availability tracking
- Seat booking/refunding
- Seat numbering system

### 6. Flight Search & Filtering

- Search by departure airport code
- Search by arrival airport code
- Search by departure date
- Combined filter support
- Sorting by seat count, price, etc.

---

## Technology Stack

- **Runtime:** Node.js v14+
- **Framework:** Express.js v4.18.2
- **Database:** MySQL 5.7+
- **ORM:** Sequelize v6.35.0
- **HTTP Client:** axios v1.6.0
- **Logging:** Winston v3.11.0
- **Code Formatter:** Prettier

---

## Installation & Setup

### Prerequisites

```bash
# Verify Node.js (v14+)
node --version

# Verify npm (v6+)
npm --version

# Verify MySQL (5.7+)
mysql --version
```

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment

Create `.env` file:

```bash
PORT=3000
NODE_ENV=development
AUTH_SERVICE_URL=http://localhost:3002/api/v1
```

### Step 3: Database Setup

```bash
# Database already created
# Run migrations
npx sequelize-cli db:migrate

# Seed sample data (optional)
npx sequelize-cli db:seed:all
```

### Step 4: Start Service

```bash
# Development
npm run dev

# Production
npm start
```

**Expected Output:**

```
Flight System is running on http://localhost:3000
```

---

## Configuration

### Environment Variables

```bash
# Server
PORT=3000
NODE_ENV=development

# Auth Service
AUTH_SERVICE_URL=http://localhost:3002/api/v1
```

### Database Configuration

File: `src/config/config.json`

```json
{
  "development": {
    "username": "<your-db-username>",
    "password": "<your-db-password>",
    "database": "Flights",
    "host": "localhost",
    "dialect": "mysql"
  }
}
```

---

## API Endpoints

### Base URL

```
http://localhost:3000/api/v1
```

### Cities Endpoints

| Method | Endpoint      | Auth     | Description      |
| ------ | ------------- | -------- | ---------------- |
| GET    | `/cities`     | ❌       | Get all cities   |
| GET    | `/cities/:id` | ❌       | Get city details |
| POST   | `/cities`     | ✅ admin | Create city      |
| PATCH  | `/cities/:id` | ✅ admin | Update city      |
| DELETE | `/cities/:id` | ✅ admin | Delete city      |

### Airports Endpoints

| Method | Endpoint        | Auth     | Description         |
| ------ | --------------- | -------- | ------------------- |
| GET    | `/airports`     | ❌       | Get all airports    |
| GET    | `/airports/:id` | ❌       | Get airport details |
| POST   | `/airports`     | ✅ admin | Create airport      |
| PATCH  | `/airports/:id` | ✅ admin | Update airport      |
| DELETE | `/airports/:id` | ✅ admin | Delete airport      |

### Airplanes Endpoints

| Method | Endpoint         | Auth     | Description          |
| ------ | ---------------- | -------- | -------------------- |
| GET    | `/airplanes`     | ❌       | Get all airplanes    |
| GET    | `/airplanes/:id` | ❌       | Get airplane details |
| POST   | `/airplanes`     | ✅ admin | Create airplane      |
| PATCH  | `/airplanes/:id` | ✅ admin | Update airplane      |
| DELETE | `/airplanes/:id` | ✅ admin | Delete airplane      |

### Flights Endpoints

| Method | Endpoint       | Auth     | Description                    |
| ------ | -------------- | -------- | ------------------------------ |
| GET    | `/flights`     | ❌       | Get all flights (with filters) |
| GET    | `/flights/:id` | ❌       | Get flight details             |
| POST   | `/flights`     | ✅ admin | Create flight                  |
| PATCH  | `/flights/:id` | ✅ admin | Update flight                  |
| DELETE | `/flights/:id` | ✅ admin | Delete flight                  |

### Seats Endpoints

| Method | Endpoint     | Auth     | Description         |
| ------ | ------------ | -------- | ------------------- |
| GET    | `/seats`     | ❌       | Get seats by flight |
| GET    | `/seats/:id` | ❌       | Get seat details    |
| POST   | `/seats`     | ✅ admin | Create seat         |
| PATCH  | `/seats/:id` | ✅ admin | Update seat         |
| DELETE | `/seats/:id` | ✅ admin | Delete seat         |

---

## Usage Examples

### Get All Cities (Public)

```bash
curl http://localhost:3000/api/v1/cities
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "New York",
      "createdAt": "2026-01-21T10:00:00.000Z"
    }
  ]
}
```

### Create City (Admin Only)

```bash
curl -X POST http://localhost:3000/api/v1/cities \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name": "Los Angeles"}'
```

### Search Flights with Filters

```bash
# By departure and arrival airport codes
curl "http://localhost:3000/api/v1/flights?departure=JFK&arrival=LAX"

# By departure date
curl "http://localhost:3000/api/v1/flights?departureDate=2026-02-15"

# Combined filters
curl "http://localhost:3000/api/v1/flights?departure=JFK&arrival=LAX&departureDate=2026-02-15"
```

### Get Available Seats for Flight

```bash
curl "http://localhost:3000/api/v1/seats?flightId=1"
```

### Create Flight (Admin Only)

```bash
curl -X POST http://localhost:3000/api/v1/flights \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "flightNumber": "AA1001",
    "airplaneId": 1,
    "departureAirportId": 1,
    "arrivalAirportId": 2,
    "departureTime": "2026-02-15T10:00:00Z",
    "arrivalTime": "2026-02-15T14:00:00Z",
    "price": 299.99,
    "totalSeats": 350
  }'
```

---

## Database Schema

### Cities Table

```sql
CREATE TABLE Cities (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) UNIQUE NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Airports Table

```sql
CREATE TABLE Airports (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) UNIQUE NOT NULL,
  code VARCHAR(10) UNIQUE NOT NULL,
  cityId INT,
  address VARCHAR(255),
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP,
  FOREIGN KEY (cityId) REFERENCES Cities(id),
  INDEX idx_code (code),
  INDEX idx_cityId (cityId)
);
```

### Airplanes Table

```sql
CREATE TABLE Airplanes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  modelNumber VARCHAR(50) UNIQUE NOT NULL,
  capacity INT NOT NULL,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP,
  INDEX idx_modelNumber (modelNumber)
);
```

### Flights Table

```sql
CREATE TABLE Flights (
  id INT PRIMARY KEY AUTO_INCREMENT,
  flightNumber VARCHAR(50) UNIQUE NOT NULL,
  airplaneId INT NOT NULL,
  departureAirportId INT NOT NULL,
  arrivalAirportId INT NOT NULL,
  departureTime DATETIME NOT NULL,
  arrivalTime DATETIME NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  totalSeats INT NOT NULL,
  totalAvailableSeats INT NOT NULL,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP,
  FOREIGN KEY (airplaneId) REFERENCES Airplanes(id),
  FOREIGN KEY (departureAirportId) REFERENCES Airports(id),
  FOREIGN KEY (arrivalAirportId) REFERENCES Airports(id),
  INDEX idx_flightNumber (flightNumber),
  INDEX idx_departureAirportId (departureAirportId),
  INDEX idx_arrivalAirportId (arrivalAirportId)
);
```

### Seats Table

```sql
CREATE TABLE Seats (
  id INT PRIMARY KEY AUTO_INCREMENT,
  flightId INT NOT NULL,
  seatNumber VARCHAR(10),
  isBooked BOOLEAN DEFAULT false,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP,
  FOREIGN KEY (flightId) REFERENCES Flights(id) ON DELETE CASCADE,
  UNIQUE KEY unique_flight_seat (flightId, seatNumber),
  INDEX idx_flightId (flightId),
  INDEX idx_isBooked (isBooked)
);
```

---

## Flight Filtering

### Supported Filters

- **departure:** Departure airport code (e.g., JFK)
- **arrival:** Arrival airport code (e.g., LAX)
- **departureDate:** Departure date (YYYY-MM-DD)

### Filter Examples

```bash
# Single filter
/api/v1/flights?departure=JFK

# Multiple filters
/api/v1/flights?departure=JFK&arrival=LAX&departureDate=2026-02-15

# With sorting (optional)
/api/v1/flights?departure=JFK&sort=price:asc
```

### Filter Logic

Filters are combined with AND logic:

```
departure = JFK AND arrival = LAX AND date = 2026-02-15
```

---

## Seat Management

### Seat States

- **Available (isBooked = false):** Can be booked
- **Booked (isBooked = true):** Already reserved

### Seat Operations

```javascript
// Get available seats
GET /api/v1/seats?flightId=1&available=true

// Get booked seats
GET /api/v1/seats?flightId=1&booked=true

// Update seat availability
PATCH /api/v1/seats/:id
{
  "isBooked": false  // Refund the seat
}
```

### Auto Seat Creation

When a flight is created with `totalSeats = 350`, the system automatically creates 350 seat rows.

---

## Integration Guide

### Auth Service Integration

All admin endpoints call Auth Service to verify token:

```javascript
// src/middlewares/auth-middleware.js
const verifyToken = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  const response = await axios.post('http://localhost:3002/api/v1/auth/verify-token', { token });
  req.user = response.data.data;
  next();
};
```

### Booking Service Integration

Booking Service calls this service to:

1. Get flight information
2. Update seat availability

```javascript
// Get flight details
GET http://localhost:3000/api/v1/flights/:flightId

// Update seat availability
PATCH http://localhost:3000/api/v1/flights/:flightId/seats
{
  "totalSeats": 2,
  "action": "book"
}
```

---

## Testing

### Health Check

```bash
curl http://localhost:3000/api/v1/info
```

### Test Admin Creation (Requires Auth Token)

First, get admin token from Auth Service, then:

```bash
curl -X POST http://localhost:3000/api/v1/cities \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name": "Test City"}'
```

### Test Public Read (No Auth)

```bash
curl http://localhost:3000/api/v1/cities
curl http://localhost:3000/api/v1/flights
curl http://localhost:3000/api/v1/airports
```

### Test Flight Search

```bash
curl "http://localhost:3000/api/v1/flights?departure=JFK&arrival=LAX"
```

---

## Troubleshooting

### Database Connection Error

```bash
# Verify MySQL is running
mysql -u <your-username> -p -e "SELECT 1;"

# Check config.json credentials
cat src/config/config.json
```

### Auth Token Verification Fails

```bash
# Ensure Auth Service is running
curl http://localhost:3002/health

# Check AUTH_SERVICE_URL in .env
grep AUTH_SERVICE_URL .env
```

### Seat Count Mismatch

```bash
# Verify total and available seats match
SELECT flightId, totalSeats, SUM(IF(isBooked=0,1,0)) as available
FROM Seats
GROUP BY flightId;
```

---

## Performance Optimization

### Indexes

All foreign key columns are indexed for fast lookups:

- `departureAirportId`
- `arrivalAirportId`
- `airplaneId`
- `cityId`

### Eager Loading

The flight retrieval uses eager loading to fetch related airports and airplanes in optimized queries.

---

## See Also

- [Main Project README](../README.md)
- [Auth Service](../auth-service/README.md)
- [Booking Service](../flight-booking-service/README.md)

---

**Last Updated:** January 21, 2026  
**Version:** 1.0.0  
**Status:** Production Ready ✅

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
DB_NAME=Flights
DB_USER=<your-db-username>
DB_PASSWORD=<your-db-password>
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

Quick reference for using the **Sequelize Command Line Interface (CLI)** to manage migrations, models, seeders, and databases in a Sequelize v6 project.

📘 **Package Reference**  
https://www.npmjs.com/package/sequelize-cli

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

## ➕ Add Constraint to a Table (Sequelize v6)

This document explains how to add \*\*database-level constraints\*\* to an existing table using Sequelize’s `queryInterface.addConstraint()` method.

📘 **Reference**  
https://sequelize.org/api/v6/class/src/dialects/abstract/query-interface.js~queryinterface#instance-method-addConstraint

## 🔍 Searching All Foreign Keys to a Table or Column in MySQL

When working with relational data in MySQL, you may want to **find all foreign key constraints** that reference a specific **table** or even a specific **column** in the database. This is especially useful when planning to **drop a table**, **rename a column**, or **ensure safe migrations**.

📘 **Reference**  
https://www.skytowner.com/explore/searching_all_foreign_keys_to_a_table_or_column_in_mysql

```js
select * from INFORMATION_SCHEMA.KEY_COLUMN_USAGE where TABLE_NAME='Table_Name';
```

#### ALL WORK DONE ABOVE IS DATABASE-LEVEL

## 🧩 Sequelize Association Helper Methods (Foreign Key Auto-Assignment)

- Sequelize provides **association helper methods** (often called _magic methods_) that automatically manage foreign keys when creating related records.
- This is a **JavaScript-level convenience feature** and **does not replace database constraints**.

## 📌 Example Use Case

```js
we have a create method in our CRUD repo so that reason we are using City.create() or in our CRUD file this.model.create()

const bangalore = await City.create({ name: 'Bangalore' });

🏗️ Creating a Related Record Using Sequelize Association Helper

await bangalore.createAirport({
  name: 'Kempegowda International Airport',
  code: 'BLR',
});
```

✔ cityId is NOT passed manually

✔ Sequelize automatically assigns cityId = bangalore.id

### 🧠 Why cityId Is Auto-Filled

This behavior works only when associations are defined.

```js
Association Definition
// City model
City.hasMany(Airport, { foreignKey: 'cityId' });

// Airport model
Airport.belongsTo(City, { foreignKey: 'cityId' });
```

Once defined, Sequelize generates helper methods that:

- Know the parent model instance (City)
- Extract its primary key (id)
- Inject it into the child model (Airport.cityId)

### ✨ Generated Helper (Magic) Methods

For a hasMany association:

```js
City.hasMany(Airport);

Sequelize automatically adds the following methods to a City instance:

| Method                        | Description                       |
| ----------------------------- | --------------------------------- |
| `city.createAirport(data)`    | Creates Airport and sets `cityId` |
| `city.getAirports()`          | Fetches all related airports      |
| `city.addAirport(airport)`    | Links an existing airport         |
| `city.setAirports(airports)`  | Replaces all related airports     |
| `city.removeAirport(airport)` | Unlinks an airport                |

```

### 🔍 What Happens Internally

```js
When you call:

bangalore.createAirport({ name: 'BLR', code: 'BLR' });

Sequelize internally executes logic equivalent to:

Airport.create({
  name: 'BLR',
  code: 'BLR',
  cityId: bangalore.id,
});

📌 This assignment is automatic and invisible to the developer.

```

## 🧱 JS-Level vs DB-Level (Critical Distinction)

When using Sequelize associations (such as `city.createAirport()`), it is very important to understand **what Sequelize does for you** and **what the database must still enforce**.

These responsibilities are split across **two layers**.

---

## ✅ JS-Level (Sequelize Convenience Layer)

Sequelize provides several **JavaScript-level conveniences** when associations are defined.

### What Sequelize Does (JS-Level)

- Automatically fills foreign keys (e.g., `cityId`)
- Generates association helper methods (magic methods)
- Reduces boilerplate code
- Works **only inside Sequelize**

### Example

```js
await city.createAirport({
  name: 'Kempegowda International Airport',
  code: 'BLR',
});
```

✔ cityId is automatically assigned from city.id

✔ No need to pass cityId manually

📌 This behavior exists only because Sequelize knows the association.

## ✅ DB-Level (Mandatory for Data Integrity)

First: What does this line REALLY mean?

```js
FOREIGN KEY (cityId) REFERENCES Cities(id)

“Every value stored in Airports.cityId must already exist in Cities.id.”
```

### 🏗️ Visual Example (Mental Model)

```js
Cities table (parent)

| id | name      |
| -- | --------- |
| 1  | Bangalore |
| 2  | Delhi     |

Airports table (child)

| id | name | cityId |
| -- | ---- | ------ |
| 10 | BLR  | 1      |
| 11 | DEL  | 2      |

✔ Valid because cityId values exist in Cities.id.

❌ Invalid case (without foreign key)

| id | name | cityId |
| -- | ---- | ------ |
| 12 | XYZ  | 999    |

🚨 City 999 does not exist → data corruption

A foreign key constraint prevents this.
```

### 🧱 Where is the foreign key defined?

```js
❌ NOT here (JS model only)

cityId: {
  type: DataTypes.INTEGER,
  allowNull: false,
}

This only creates a column — no protection.
```

## ✅ Foreign Key is defined in the DATABASE

There are two correct ways to set it.

### ✅ Method 1: Using Sequelize Migration (RECOMMENDED)

This is what you should use in production.

Example Migration

```js
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint('Airports', {
      fields: ['cityId'],
      type: 'foreign key',
      name: 'fk_airports_city_id',
      references: {
        table: 'Cities',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeConstraint('Airports', 'fk_airports_city_id');
  },
};
```

What this does in MySQL
It runs SQL similar to:

```js
ALTER TABLE Airports
ADD CONSTRAINT fk_airports_city_id
FOREIGN KEY (cityId)
REFERENCES Cities(id)
ON DELETE RESTRICT
ON UPDATE CASCADE;

📌 Now the database enforces the relationship.
```

### ✅ Method 2: Pure SQL (Direct DB Way)

You can also add it manually in MySQL.

```js
ALTER TABLE Airports
ADD CONSTRAINT fk_airports_city_id
FOREIGN KEY (cityId)
REFERENCES Cities(id);

Same result — Sequelize just automates this.
```

### 🧪 What Happens AFTER Foreign Key is Added?

```js
❌ Invalid insert (blocked)

INSERT INTO Airports (name, cityId)
VALUES ('Fake Airport', 999);

💥 ERROR:

Cannot add or update a child row: a foreign key constraint fails

❌ Invalid delete (blocked)

DELETE FROM Cities WHERE id = 1;

If airports exist:

Cannot delete or update a parent row

(unless CASCADE is enabled)
```

### ❓ What does “(unless CASCADE is enabled)” mean?

It refers to what happens when you try to delete or update a parent row that is referenced by child rows.

🧱 Situation Setup (Example)

```js
Parent table: Cities

| id | name      |
| -- | --------- |
| 1  | Bangalore |

Child table: Airports

| id | name | cityId |
| -- | ---- | ------ |
| 10 | BLR  | 1      |

There is a foreign key:

FOREIGN KEY (cityId) REFERENCES Cities(id)
```

```js
🚫 Default Behavior (NO CASCADE)

If your foreign key is defined like this:

FOREIGN KEY (cityId) REFERENCES Cities(id)

❌ Try to delete parent

DELETE FROM Cities WHERE id = 1;

💥 Result

Cannot delete or update a parent row: a foreign key constraint fails

📌 Why?
Because Airports.cityId = 1 still exists.

👉 This is the safe default behavior.
```

### ✅ What changes when CASCADE is enabled

```js
🔄 ON DELETE CASCADE

Foreign key with CASCADE

FOREIGN KEY (cityId)
REFERENCES Cities(id)
ON DELETE CASCADE

🧨 Now delete parent

DELETE FROM Cities WHERE id = 1;

✅ What the database does automatically

Deletes all airports with cityId = 1
Then deletes the city

📌 You did not delete airports manually
📌 The database did it for you

🔄 ON UPDATE CASCADE

Without CASCADE

UPDATE Cities SET id = 2 WHERE id = 1;

❌ Fails because airports still reference 1

With CASCADE

FOREIGN KEY (cityId)
REFERENCES Cities(id)
ON UPDATE CASCADE

✅ Database automatically updates:

Airports.cityId: 1 → 2
```

### 🧠 Summary of Behaviors

```js
| Rule                  | What Happens                    |
| --------------------- | ------------------------------- |
| `ON DELETE RESTRICT`  | Block delete if children exist  |
| `ON DELETE NO ACTION` | Same as RESTRICT (MySQL)        |
| `ON DELETE CASCADE`   | Delete child rows automatically |
| `ON DELETE SET NULL`  | Set `cityId` to NULL            |
| `ON UPDATE CASCADE`   | Update child foreign keys       |

```

⚠️ Why CASCADE is Dangerous if Misused

- Deleting one city can delete thousands of airports
- Deletes happen silently
- Hard to recover if done accidentally

📌 CASCADE should be used only when child data fully depends on parent.

🧠 Golden Rule (Very Important)

- CASCADE means: “If the parent dies, the children die automatically.”
- Use it intentionally, not by default.

### 📘 Express req Object – Quick Reference

- ✅ Top 10 req Properties (Must Know)

### 📌 `req.query`

#### Query Parameters from the URL

Query parameters are used to send optional data in the URL, typically after a `?`.

---

🔹 Example Request

```http
GET /api/v1/flights?trips=BOM-DEL
```

🔹 Value in Code

```js
req.query;
// { trips: 'BOM-DEL' }
```

📌 Common Use Cases

Filtering

- Example: ?status=active

Pagination

- Example: ?page=1&limit=10

Sorting

- Example: ?sort=price&order=asc

📝 Notes

- Query parameters are always received as strings
- They are optional and do not affect the route path
- Best suited for read-only operations (GET requests)

## 2️⃣ `req.params`

### Route Parameters

Route parameters are variables defined directly in the URL path.

---

### 🔹 Route

```http
GET /flights/:id
```

🔹 Value

```js
req.params;
// { id: '123' }
```

📌 Used for

- IDs
- Resource identification

## 3️⃣ `req.body`

### Request Payload (POST / PUT / PATCH)

The request body contains data sent by the client to the server.

---

### 🔹 Example Request

```http
POST /flights
```

```json
{
  "flightNumber": "AI104"
}
```

🔹 Value

```js
req.body;
// { flightNumber: 'AI104' }
```

📌 Used for

- Creating resources
- Updating resources

## 4️⃣ `req.method`

### HTTP Method

Indicates the HTTP method used for the request.

```js
req.method;
// 'GET' | 'POST' | 'PUT' | 'DELETE'
```

## 5️⃣ `req.url`

### Raw URL (without base route)

Returns the URL relative to the mounted route, including query parameters.

```js
req.url;
// '/?trips=BOM-DEL'
```

## 6️⃣ `req.originalUrl`

### Full Request URL

Returns the complete request URL including base path and query parameters.

```js
req.originalUrl;
// '/api/v1/flights?trips=BOM-DEL'
```

📌 Used for

- Logging
- Debugging

## 7️⃣ `req.baseUrl`

### Base Path Where Router Is Mounted

Returns the matched URL path on which a router instance was mounted.

```js
req.baseUrl;
// '/api/v1/flights'
```

## 8️⃣ `req.headers`

### Request Headers

Contains all incoming HTTP request headers.

```js
req.headers['user-agent'];
// 'PostmanRuntime/7.51.0'
```

📌 Used for

- Authorization
- Content-Type
- API keys

## 9️⃣ `req.ip`

### Client IP Address

Returns the IP address of the request sender.

```js
req.ip;
```

📌 Used for

- Security
- Rate limiting
- Logging

## 🔟 `req.path`

### URL Path Without Query Parameters

Returns only the pathname part of the URL.

```js
req.path;
// '/'
```

### 🏁 Summary

```js
| Property          | Purpose              |
| ----------------- | -------------------- |
| `req.query`       | Filters & pagination |
| `req.params`      | Route identifiers    |
| `req.body`        | Payload              |
| `req.method`      | HTTP method          |
| `req.url`         | Raw URL              |
| `req.originalUrl` | Full URL             |
| `req.baseUrl`     | Router base          |
| `req.headers`     | Metadata             |
| `req.ip`          | Client IP            |
| `req.path`        | Clean path           |
```

### 📘 Flights API – Sorting (Quick Guide)

🔁 High-Level Flow (Big Picture)

```scss
Client (URL with query params)
        ↓
Controller (getFlights)
        ↓
Service (getFlights)
        ↓
Filter Builder (buildFlightFilter)
        ↓
Repository (getAllFlights)
        ↓
Sequelize → Database
```

1️⃣ Client Request (Entry Point)

```http
GET /api/v1/flights
?trips=BOM-DEL
&price=1000-5000
&travelers=150
&date=2026-01-05
&sort=totalSeats:asc,price:desc

All filters arrive in:
- req.query
```

2️⃣ Controller Layer

What happens here:

- Takes query params
- Sends them to service
- Handles HTTP response
- Does NOT contain business logic

📌 Controller responsibility:

- HTTP in → HTTP out

3️⃣ Service Layer

What happens here:

- Calls buildFlightFilter(query)
- Receives a Sequelize-ready filter object
- Passes it to repository

📌 Service responsibility:

- Business logic orchestration

4️⃣ Filter Builder (buildFlightFilter)

- This is the core logic.

✅ Final customFilter Object

```js
{
  departureAirportId: 'BOM',
  arrivalAirportId: 'DEL',
  price: { [Op.between]: [1000, 5000] },
  totalSeats: { [Op.gte]: 150 },
  departureTime: { [Op.between]: [...] },
  order: [
    ['totalSeats', 'ASC'],
    ['price', 'DESC']
  ]
}

```

5️⃣ Repository Layer

```js
async getAllFlights(filter) {
  const { order, ...rest } = filter;

  const flights = await Flights.findAll({
    where: rest,
    order,
  });

  return flights;
}

Key concept: destructuring

filter → everything
order  → sorting
rest   → WHERE conditions

rest → goes to where
order → goes to order
```

6️⃣ Sequelize Query (Conceptual SQL)

```sql
SELECT * FROM Flights
WHERE departureAirportId = 'BOM'
  AND arrivalAirportId = 'DEL'
  AND price BETWEEN 1000 AND 5000
  AND totalSeats >= 150
  AND departureTime BETWEEN '2026-01-05' AND '2026-01-05 23:59:59'
ORDER BY totalSeats ASC, price DESC;

```

```js
| Layer          | Responsibility              |
| -------------- | --------------------------- |
| Controller     | HTTP handling               |
| Service        | Orchestration               |
| Filter Builder | Validation + query building |
| Repository     | DB execution                |
| Sequelize      | SQL generation              |

```

### 🔍 Eager Loading

```
👉 Official Docs: https://sequelize.org/docs/v6/advanced-association-concepts/eager-loading/
```

✅ Why Use Eager Loading

- Fetch related models in a single query (or optimized queries)
- Improve performance by reducing database calls
- Simplify data access when relationships matter

## 🧠 What’s special about non-primary key relations?

- By default, Sequelize assumes this:

```js
foreignKey  →  targetModel.primaryKey (id)
```

- But your case is:

```js
Flights.departureAirportId  →  Airports.code
```

- This breaks Sequelize’s default assumptions.

### ✅ What you MUST define (3 layers)

- 1️⃣ Database (MIGRATION) — REQUIRED

```js
You must explicitly define the FK constraint:

await queryInterface.addConstraint('Flights', {
  fields: ['departureAirportId'],
  type: 'foreign key',
  references: {
    table: 'Airports',
    field: 'code',
  },
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE',
});

This tells the database what the relationship is.
```

```js
2️⃣ Sequelize Model — REQUIRED

Flights.belongsTo(Airport, {
foreignKey: 'departureAirportId',
targetKey: 'code',
as: 'departureAirport',
});

Without targetKey, Sequelize will silently try to join on id.

```

```js
3️⃣ Reverse association — OPTIONAL but recommended
Airport.hasMany(Flights, {
  foreignKey: 'departureAirportId',
  sourceKey: 'code',
  as: 'departingFlights',
});

This allows:

eager loading from Airport → Flights
clearer model semantics
```

### ✅ Real-life Example: Preventing Overbooking with `FOR UPDATE`

#### Scenario

Assume a flight has **only 1 seat left** (`totalSeats = 1`).

Two users try to book the same flight **at the exact same time**:

- ✅ User A
- ✅ User B

---

### ✅ What happens when User A calls `updateRemainingSeats()`

1. **Transaction begins**
   - Database starts a safe and isolated transaction.

2. **Locks the flight row**
   - The query runs like this internally:
     ```sql
     SELECT * FROM flights WHERE id = ? FOR UPDATE;
     ```
   - This locks the selected flight row so nobody else can update it.

3. **Decreases seat count**
   - Seat count changes:
     ```
     totalSeats = 1 → totalSeats = 0
     ```

4. **Commits transaction**
   - Database permanently saves the changes.

5. **Unlocks row**
   - The lock is released after commit.

✅ User A successfully books the last seat.

---

### ✅ What happens when User B calls `updateRemainingSeats()` at the same time

1. User B also starts a transaction.

2. User B tries to lock the same flight row:
   ```sql
   SELECT * FROM flights WHERE id = ? FOR UPDATE;
   ```
3. User B waits ⏳
4. Because User A already has the lock
5. User B cannot proceed until User A commits or rolls back
6. After User A commits:
7. The row becomes unlocked
8. User B now reads the updated seats:
9. totalSeats = 0
10. Booking fails OR seats are not decremented because no seats are available.

✅ Result: No overbooking happens

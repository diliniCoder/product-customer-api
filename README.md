# Retail Inventory & Customer API

A RESTful API for retail stock management and customer registration. The API provides product catalog operations, validates incoming customer data, and persists records in a lightweight SQLite database.

## Features

- Create, retrieve, update, and delete product records
- Retrieve products by ID, minimum quantity, or minimum unit price
- Register customers with server-side input validation
- Validate email addresses using a regular expression
- Require credit card values to contain exactly 12 numeric digits
- Prevent duplicate customer email addresses
- Return clear HTTP responses, including `201 Created` and `400 Bad Request`
- Persist product and customer data with SQLite
- Restrict cross-origin access through a configurable CORS allowlist

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Express | REST API and routing |
| SQLite | Local relational database |
| sqlite3 | SQLite driver for Node.js |
| CORS | Cross-origin request configuration |

## Project Structure

```text
.
├── database.js       # Database connection and table creation
├── server.js         # Express application and API routes
├── package.json      # Dependencies and npm scripts
└── README.md         # Project documentation
```

## Installation

### Prerequisites

- Node.js
- npm

### Setup

1. Clone the repository and enter its directory:

   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the API:

   ```bash
   node server.js
   ```

   You can also use:

   ```bash
   npm start
   ```

4. Open `http://localhost:8080` to confirm that the server is running.

The server uses port `8080` by default. Set the `PORT` environment variable to use a different port. Allowed browser origins can be supplied as a comma-separated list through `CORS_ALLOWED_ORIGINS`.

## API Documentation

Base URL:

```text
http://localhost:8080
```

### Customer

| Method | Endpoint | Description | Success | Error |
| --- | --- | --- | --- | --- |
| `POST` | `/api/customer` | Validate and register a customer | `201 Created` | `400 Bad Request` |

Example request:

```json
{
  "name": "Sample Customer",
  "email": "customer@example.com",
  "creditCard": "123456789012"
}
```

Example success response:

```json
{
  "message": "success",
  "customerId": 1
}
```

Customer validation rules:

- `name`, `email`, and `creditCard` are required.
- `email` must match a valid email-address pattern.
- `creditCard` must contain exactly 12 digits.
- Each email address must be unique.

### Products

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/products` | Return all products |
| `GET` | `/api/products/:id` | Return a product by ID |
| `GET` | `/api/products/quantity/:quantity` | Return a product above the supplied quantity |
| `GET` | `/api/products/unitPrice/:unitPrice` | Return a product above the supplied unit price |
| `POST` | `/api/products` | Create a product |
| `PUT` | `/api/products` | Update a product using the ID in the request body |
| `DELETE` | `/api/products/delete/:id` | Delete a product by ID |
| `DELETE` | `/api/products/deleteAll/:id` | Delete products with IDs greater than the supplied ID |

Example product request:

```json
{
  "productName": "Basmati Rice",
  "description": "Long-grain rice",
  "category": "Rice",
  "brand": "Sample Brand",
  "expiredDate": "2027-05-04",
  "manufacturedDate": "2026-02-20",
  "batchNumber": 324567,
  "unitPrice": 1020,
  "quantity": 200,
  "createdDate": "2026-06-27"
}
```

For a `PUT /api/products` request, include the product `id` in the JSON body.

### Response Format

Successful requests use a JSON structure similar to:

```json
{
  "message": "success",
  "data": {}
}
```

Validation and database errors use:

```json
{
  "error": "Description of the error"
}
```

## Recommended `.gitignore`

Use the following entries to keep dependencies, environment variables, runtime databases, and SQLite temporary files out of version control:

```gitignore
# Dependencies
node_modules/

# Environment variables
.env
.env.*
!.env.example

# Runtime database
db.sqlite

# SQLite lock and journal files
*.sqlite-shm
*.sqlite-wal
*.sqlite-journal
*.db-shm
*.db-wal
*.db-journal

# npm logs
npm-debug.log*
```

## Security Note

The 12-digit credit card rule reflects this project's validation requirement. A production application should never store raw payment card numbers. Use a PCI-compliant payment provider and store only provider-issued tokens or non-sensitive references.

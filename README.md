# ELEC3 - Node.js Programming

**Full Name:** Jhasmine M. Aquino  
**Section:** IV-BSIT-A  
**Course Code and Title:** ELEC 3 - Node.js Self-Paced Learning Assignment

---

## Repository Description

This repository contains my Node.js programming activities for ELEC 3. These activities demonstrate my understanding of Node.js project setup, package management, modules, file handling, server development, REST-style APIs, middleware, and API testing.

The activities are organized into separate folders under Set 1 and Set 2, with each set maintained on its own Git branch.

---

## Set 1 - Node.js Activities

**Branch:** `set1`

| Activity | Description | Folder |
|---|---|---|
| N1 - Project Setup and Package Management | Creates a Node.js project, initializes npm, installs packages, and manages dependencies using package.json. | [Open N1](set1/n1-setup/) |
| N2 - Modular Calculator | Performs addition, subtraction, multiplication, division, and average calculations using custom JavaScript modules. | [Open N2](set1/n2-calculator/) |
| N3 - File Manager with fs and path | Creates, reads, updates, lists, and deletes text files using Node.js fs and path modules. | [Open N3](set1/n3-file-manager/) |

## Set 2 - Node.js Activities

**Branch:** `set2`

| Activity | Description | Folder |
|---|---|---|
| N4 - Basic HTTP Server | Creates a basic web server using Node.js built-in HTTP module and handles different URL requests with appropriate responses and status codes. | [Open N4](set2/n4-server/) |
| N5 - REST-style API | Creates a REST-style API that performs CRUD operations (GET, POST, PUT, DELETE) for managing book records using JSON data. | [Open N5](set2/n5-api/) |
| N6 - Middleware and API Testing | Extends the N5 API by implementing custom logger and JSON middleware and testing all API endpoints using Postman or Thunder Client. | [Open N6](set2/n6-middleware/) |

---

## How to Run the Activities

### Set 1

#### N1 - Project Setup and Package Management

```bash
cd set1/n1-setup
npm install
npm start
```

#### N2 - Modular Calculator

```bash
cd set1/n2-calculator
```

**Addition**
```bash
node index.js add 12 8
```

**Subtraction**
```bash
node index.js subtract 12 8
```

**Multiplication**
```bash
node index.js multiply 12 8
```

**Division**
```bash
node index.js divide 12 8
```

**Average**
```bash
node index.js average 12 8
```

#### N3 - File Manager with fs and path

```bash
cd set1/n3-file-manager
```

**Create a file**
```bash
node index.js create notes.txt "Hello World"
```

**Read a file**
```bash
node index.js read notes.txt
```

**Update a file**
```bash
node index.js update notes.txt "This is additional content."
```

**Delete a file**
```bash
node index.js delete notes.txt
```

**List all files**
```bash
node index.js list
```

### Set 2

#### N4 - Basic HTTP Server

Navigate to the project folder:

```bash
cd set2/n4-server
```

Start the server:

```bash
node server.js
```

The server listens on port **8000**.

Open the following URLs in your browser:

| Page | URL |
|---|---|
| Home Page | http://localhost:8000/ |
| About Page | http://localhost:8000/about |
| Contact Page | http://localhost:8000/contact |
| 404 Page | http://localhost:8000/unknown |

#### N5 - REST-style API

Navigate to the project folder:

```bash
cd set2/n5-api
```

Start the API server:

```bash
node server.js
```

Test the following endpoints using Postman or Thunder Client:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `http://localhost:8000/api/books` | Retrieves all books. |
| GET | `http://localhost:8000/api/books/1` | Retrieves a specific book by ID. |
| POST | `http://localhost:8000/api/books` | Adds a new book. |
| PUT | `http://localhost:8000/api/books/1` | Updates an existing book. |
| DELETE | `http://localhost:8000/api/books/1` | Deletes a book by ID. |

**Example POST Request Body (JSON):**

```json
{
  "title": "The Fault in Our Stars",
  "author": "John Green"
}
```

For POST and PUT requests, select **Body → JSON**, enter the request data, and send the request.

All API responses are returned in JSON format with the appropriate HTTP status codes.

#### N6 - Middleware and API Testing

Navigate to the project folder:

```bash
cd set2/n6-middleware
```

Start the server:

```bash
node server.js
```

Test all five API endpoints using Postman or Thunder Client:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `http://localhost:8000/api/books` | Retrieves all books. |
| GET | `http://localhost:8000/api/books/1` | Retrieves a specific book by ID. |
| POST | `http://localhost:8000/api/books` | Adds a new book. |
| PUT | `http://localhost:8000/api/books/1` | Updates an existing book. |
| DELETE | `http://localhost:8000/api/books/1` | Deletes a book by ID. |

**Middleware Implemented:**

1. **Logger Middleware** - Logs the HTTP method, requested URL, and date and time of every incoming request in the terminal.
2. **JSON Middleware** - Sets the `Content-Type: application/json` header for all API responses.

**Example Terminal Output:**

```text
GET /api/books - 12/06/2026, 12:46:50 PM
GET /api/books/1 - 12/06/2026, 12:57:10 PM
POST /api/books - 12/06/2026, 12:59:07 PM
PUT /api/books/1 - 12/06/2026, 1:02:58 PM
DELETE /api/books/1 - 12/06/2026, 1:04:15 PM
```

---

## Screenshots

### Set 1

**N1 - Project Setup and Package Management**

[View N1 Screenshots](https://github.com/aquinoJhasmine07/ELEC3-Nodejs-Aquino/tree/set1/set1/n1-setup/Screenshots)

**N2 - Modular Calculator**

[View N2 Screenshots](https://github.com/aquinoJhasmine07/ELEC3-Nodejs-Aquino/tree/set1/set1/n2-calculator/Screenshots)

**N3 - File Manager with fs and path**

[View N3 Screenshots](https://github.com/aquinoJhasmine07/ELEC3-Nodejs-Aquino/tree/set1/set1/n3-file-manager/Screenshots)

### Set 2

**N4 - Basic HTTP Server**

[View N4 Screenshots](https://github.com/aquinoJhasmine07/ELEC3-Nodejs-Aquino/tree/set2/set2/n4-server/screenshots)

**N5 - REST-style API**

[View N5 Screenshots](https://github.com/aquinoJhasmine07/ELEC3-Nodejs-Aquino/tree/set2/set2/n5-api/screenshots)

**N6 - Middleware and API Testing**

[View N6 Screenshots](https://github.com/aquinoJhasmine07/ELEC3-Nodejs-Aquino/tree/set2/set2/n6-middleware/screenshots)

---

## Technologies Used

- Node.js
- JavaScript
- npm (Node Package Manager)
- CommonJS Modules
- File System (fs) Module
- Path Module
- HTTP Module
- REST-style API
- HTTP Methods (GET, POST, PUT, DELETE)
- Middleware
- JSON
- Postman
- Built-in Node.js Modules
- Visual Studio Code
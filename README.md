# ELEC3 - Node.js Programming

**Full Name:** Jhasmine M. Aquino  
**Section:** IV-BSIT-A  
**Course Code and Title:** ELEC 3 - Node.js Self-Paced Learning Assignment

---

## Repository Description

This repository contains my Node.js programming activities for ELEC 3. These activities demonstrate my understanding of Node.js project setup, package management, modules, file handling, and built-in modules.

The activities are organized into separate folders under Set 1.

---

## Set 1 - Node.js Activities

**Branch:** `set1`

| Activity | Description | Folder |
|---|---|---|
| N1 - Project Setup and Package Management | Creates a Node.js project, initializes npm, installs packages, and manages dependencies using package.json. | [Open N1](set1/n1-setup/) |
| N2 - Modular Calculator | Performs addition, subtraction, multiplication, division, and average calculations using custom JavaScript modules. | [Open N2](set1/n2-calculator/) |
| N3 - File Manager with fs and path | Creates, reads, updates, lists, and deletes text files using Node.js fs and path modules. | [Open N3](set1/n3-file-manager/) |

---

## How to Run the Activities

### N1 - Project Setup and Package Management

Navigate to the project folder:

```bash
cd set1/n1-setup
```

Install the dependencies:

```bash
npm install
```

Run the project:

```bash
npm start
```

### N2 - Modular Calculator

Navigate to the project folder:

```bash
cd set1/n2-calculator
```

Run the calculator using the following commands:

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

### N3 - File Manager with fs and path

Navigate to the project folder:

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

---

## Screenshots

### N1 - Project Setup and Package Management

![N1 Screenshot](screenshots/n1.png)

### N2 - Modular Calculator

![N2 Screenshot](screenshots/n2.png)

### N3 - File Manager with fs and path

![N3 Screenshot](screenshots/n3.png)

---

## Technologies Used

- Node.js
- JavaScript
- npm (Node Package Manager)
- CommonJS Modules
- File System (fs) Module
- Path Module
- Built-in Node.js Modules
- Visual Studio Code
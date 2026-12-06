# N5: REST-style API

**Name:** Jhasmine M. Aquino
**Section:** IV - BSIT - A

A simple REST-style API for managing books, built with Node.js and the built-in `http` module. 

## Endpoints

| Method | Endpoint         | What it does                                                                 |
|--------|------------------|------------------------------------------------------------------------------|
| GET    | `/api/books`     | Returns all books                                                            |
| GET    | `/api/books/:id` | Returns one book, or a 404 JSON message if the id does not exist             |
| POST   | `/api/books`     | Adds a new book from the JSON body and returns it with status 201            |
| PUT    | `/api/books/:id` | Updates an existing book                                                     |
| DELETE | `/api/books/:id` | Removes a book                                                               |
//  Name: Jhasmine M. Aquino
//  Section: IV - BSIT - A
//  Activity: N5: REST-style API 
//  Date: December 3, 2026 

import { createServer } from 'http';

const PORT = 8000;

// Array na kung saan mastore ang data
let books = [
    { id: 1, title: 'The Fault in Our Stars', author: 'John Green' },
    { id: 2, title: 'Everything, Everything', author: 'Nicola Yoon' },
    { id: 3, title: 'Five Feet Apart', author: 'Rachael Lippincott'}
];

// Ibibigay na ID sa next na book na i-aadd
let nextId = 4; 

const server = createServer((req, res) => {
    // GET api/books - returns all books
    if (req.url === '/api/books' && req.method === 'GET') {
    res.setHeader('Content-Type', 'application/json');
    res.write(JSON.stringify(books, null, 2));
    res.end();

    // GET /api/books/:id - returns the book with the id na nilagay sa url
    }else if (req.url.match(/^\/api\/books\/([0-9]+)$/) && req.method === 'GET') {
    const id = req.url.split('/')[3];
    const book = books.find((book) => book.id === parseInt(id));
    res.setHeader('Content-Type', 'application/json');
    if (book) {
      res.write(JSON.stringify(book, null, 2));
      
    // If walang id na nagmamatch dun sa nilagay sa url
    } else { 
      res.statusCode = 404; 
      res.write(JSON.stringify({ message: 'Book not found' }));
    }
    res.end();

    // POST /api/books - para mag-add ng new book from the JSON body
  } else if (req.url === '/api/books' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      res.setHeader('Content-Type', 'application/json');
      try {
        const data = JSON.parse(body);
        const newBook = { id: nextId++, title: data.title, author: data.author };
        books.push(newBook);
        // Status 201 means successfully created 
        res.statusCode = 201;
        res.write(JSON.stringify(newBook, null, 2));
      } catch (error) {
        // Kapag invalid ang JSON data, magbibigay ng 400 error.
        res.statusCode = 400;
        res.write(JSON.stringify({ message: 'Invalid JSON' }));
      }
      res.end();
    });

    // PUT /api/books/:id -  para i-update ang information ng existing book.
    } else if (req.url.match(/^\/api\/books\/([0-9]+)$/) && req.method === 'PUT') {
        const id = req.url.split('/')[3];
        let body = '';
        req.on('data', (chunk) => {
        body += chunk.toString();
        });
        req.on('end', () => {
        const book = books.find((book) => book.id === parseInt(id));
        res.setHeader('Content-Type', 'application/json');
        if (!book) {
            res.statusCode = 404;
            res.write(JSON.stringify({ message: 'Book not found' }));
        } else {
            try {
            const data = JSON.parse(body);
            // Yung fields lang na kasama sa request ang ia-update.
            if (data.title) book.title = data.title;
            if (data.author) book.author = data.author;
            res.statusCode = 200;
            res.write(JSON.stringify(book, null, 2));
            } catch (error) {
            res.statusCode = 400;
            res.write(JSON.stringify({ message: 'Invalid JSON' }));
            }
        }
        res.end();
        });

    // DELETE /api/books/:id - removes a book 
    } else if (req.url.match(/^\/api\/books\/([0-9]+)$/) && req.method === 'DELETE') {
        const id = req.url.split('/')[3];
        const index = books.findIndex((book) => book.id === parseInt(id));
        res.setHeader('Content-Type', 'application/json');
        if (index === -1) {
        res.statusCode = 404;
        res.write(JSON.stringify({ message: 'Book not found' }));
        }  else {
        const [deletedBook] = books.splice(index, 1);
        res.statusCode = 200;
        res.write(JSON.stringify({ message: `${deletedBook.title} deleted` }, null, 2));
        }
        res.end();

    // Kapag hindi nagmatch ung request 
    } else {
        res.setHeader('Content-Type', 'application/json');
        res.statusCode = 404;
        res.write(JSON.stringify({ message: 'Route not found' }));
        res.end();
  }
});  

server.listen(PORT, () => {
  console.log('Server is running at http://localhost:' + PORT);
});
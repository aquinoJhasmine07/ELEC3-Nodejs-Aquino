//  Name: Jhasmine M. Aquino
//  Section: IV - BSIT - A
//  Activity: N6: Middleware and API Testing 
//  Date: December 3, 2026 

import { createServer } from 'http';

const PORT = 8000;

// Array na kung saan mase-store ang data
let books = [
    { id: 1, title: 'The Fault in Our Stars', author: 'John Green' },
    { id: 2, title: 'Everything, Everything', author: 'Nicola Yoon' },
    { id: 3, title: 'Five Feet Apart', author: 'Rachael Lippincott'}
];

// Ibibigay na ID sa next na book na i-aadd
let nextId = 4; 

// Middleware 1: Logs the method, URL, at date/time ng bawat request.
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
  next();
};

// Middleware 2: Sets the Content-Type header for all responses, kaya hindi na need ulitin for each route
const jsonMiddleware = (req, res, next) => {
  res.setHeader('Content-Type', 'application/json');
  next();
};

const server = createServer((req, res) => {
  // pagdating ng request, dadaan muna sa logger, tapos sa jsonMiddleware, saka pa lang pupunta sa routes
  logger(req, res, () => {
    jsonMiddleware(req, res, () => {

      // GET /api/books - returns all books
      if (req.url === '/api/books' && req.method === 'GET') {
        res.write(JSON.stringify(books, null, 2));
        res.end();

      // GET /api/books/:id - returns the book with the id na nilagay sa url
      } else if (req.url.match(/^\/api\/books\/([0-9]+)$/) && req.method === 'GET') {
        const id = req.url.split('/')[3];
        const book = books.find((book) => book.id === parseInt(id));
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
        if (index === -1) {
          res.statusCode = 404;
          res.write(JSON.stringify({ message: 'Book not found' }));
        } else {
          const [deletedBook] = books.splice(index, 1);
          res.statusCode = 200;
          res.write(JSON.stringify({ message: `${deletedBook.title} deleted` }, null, 2));
        }
        res.end();

      // Kapag hindi nagmatch ung request 
      } else {
        res.statusCode = 404;
        res.write(JSON.stringify({ message: 'Route not found' }));
        res.end();
      }
    });
  });
});

server.listen(PORT, () => {
  console.log('Server is running at http://localhost:' + PORT);
});

//  Name: Jhasmine M. Aquino
//  Section: IV - BSIT - A
//  Activity: N4: Basic HTTP Server
//  Date: December 3, 2026 

import http from 'http';

// Port na gagamitin ng server
const PORT = 8000;

// Runs every time my request
const server = http.createServer((req, res) => {

    // Responses na makikita depende sa url na bubuksan
    if (req.url === '/') {
        res.writeHead(200, { 'Content-type': 'text/html' });
        res.end('<h1 style="text-align: center;">Home</h1><p style="text-align: center;">Jhasmine M. Aquino <br>IV - BSIT - A</p>');
    } else if (req.url === '/about') {
        res.writeHead(200, { 'Content-type': 'text/html' });
        res.end('<h1 style="text-align: center;">About Me</h1><p style="text-align: center;">I am a 4th-year BSIT student at Pangasinan State University. <br>I enjoy listening to music, watching movies, and browsing online shops during my free time.</p>');
    } else if (req.url === '/contact') {
        res.writeHead(200, { 'Content-type': 'text/html' });
        res.end('<h1 style="text-align: center;">Contact</h1><p style="text-align: center;">Contact Information <br> <br> Email: aquinojhasmine5@gmail.com</p>');

    // If hindi existing ung url na nilagay, magdidisplay ang 404 
    } else {
        res.writeHead(404, { 'Content-type': 'text/html' });
        res.end('<h1 style="text-align: center;">404 <br>Page not found</h1>');
    }
});

// Starts the server and magdidisplay ang message na "Server is running at http://localhost:8000" sa terminal
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
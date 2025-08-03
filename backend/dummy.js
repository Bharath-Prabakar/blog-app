import http from 'http';

// Start the server
const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/gpa') {
    let body = '';

    // Collect data chunks
    req.on('data', chunk => {
      body += chunk;
    });

    // All data received
    req.on('end', () => {
      try {
        const gpa = JSON.parse(body); // Parse incoming GPA data

        // Extract values and calculate CGPA
        const values = Object.values(gpa);
        const sum = values.reduce((acc, val) => acc + val, 0);
        const cgpa = sum / values.length;

        // Update object
        const responseObj = {
          ...gpa,
          cgpa: parseFloat(cgpa.toFixed(2))
        };

        // Respond with updated object
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(responseObj));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
      }
    });
  } else {
    // Handle other routes
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Route not found' }));
  }
});

server.listen(3000, () => {
  console.log('Server is running at http://localhost:3000');
});

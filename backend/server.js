const http = require('http');

const PORT = process.env.PORT || 3000;

function handler(req, res) {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ status: 'ok', message: 'Backend is running' }));
}

const server = http.createServer(handler);

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT}`);
  });
}

module.exports = { handler };

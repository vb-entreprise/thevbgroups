const http = require('http');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');

const PORT = process.env.PORT || 8080;
const DIST_DIR = path.resolve('/home/thevbgroups/public_html/dist');

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.mjs': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon'
};

// API proxy function
const proxyToEmailService = (req, res) => {
  const options = {
    hostname: 'localhost',
    port: 3001,
    path: req.url,
    method: req.method,
    headers: {
      ...req.headers,
      'host': 'localhost:3001'
    }
  };

  const proxyReq = http.request(options, (proxyRes) => {
    // Don't write headers if already sent
    if (!res.headersSent) {
      res.writeHead(proxyRes.statusCode, proxyRes.headers);
    }
    proxyRes.pipe(res);
  });

  proxyReq.on('error', (err) => {
    console.error('Proxy error:', err);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ 
        success: false, 
        error: 'Failed to connect to email service' 
      }));
    }
  });

  // Handle multipart form data properly
  if (req.method === 'POST' || req.method === 'PUT') {
    // For multipart form data, pipe the request directly
    if (req.headers['content-type'] && req.headers['content-type'].includes('multipart/form-data')) {
      req.pipe(proxyReq);
    } else {
      // For JSON data, collect body and send
      let body = '';
      req.on('data', chunk => {
        body += chunk.toString();
      });
      req.on('end', () => {
        proxyReq.write(body);
        proxyReq.end();
      });
    }
  } else {
    proxyReq.end();
  }
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURI(req.url.split('?')[0]);
  console.log('Request:', reqPath);

  // Handle API requests - proxy to email service
  if (reqPath.startsWith('/api/')) {
    console.log('Proxying API request:', reqPath);
    return proxyToEmailService(req, res);
  }

  // Remove leading slash to make path relative
  reqPath = reqPath.replace(/^\//, '');
  
  // If path is empty or just '/', serve index.html
  if (!reqPath || reqPath === '/') {
    reqPath = 'index.html';
  }

  const filePath = path.join(DIST_DIR, reqPath);
  console.log('Serving file:', filePath);

  // Check if file exists
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const extname = path.extname(filePath);
    const contentType = mimeTypes[extname] || 'application/octet-stream';
    
    // Set CORS headers for all responses
    const headers = {
      'Content-Type': contentType,
      'Cache-Control': contentType === 'text/html' ? 'no-cache' : 'public, max-age=31536000',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };
    
    // Log file access
    console.log(`Serving ${filePath} with content type ${contentType}`);
    
    // Read file and serve it
    try {
      const fileContent = fs.readFileSync(filePath);
      res.writeHead(200, headers);
      res.end(fileContent);
    } catch (err) {
      console.error('Error reading file:', err);
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Internal server error');
    }
    return;
  }

  // For all other requests (SPA routes), serve index.html
  const indexPath = path.join(DIST_DIR, 'index.html');
  try {
    const content = fs.readFileSync(indexPath);
    res.writeHead(200, { 
      'Content-Type': 'text/html',
      'Cache-Control': 'no-cache',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end(content);
  } catch (err) {
    console.error('Error reading index.html:', err);
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Internal server error');
  }
});

server.listen(PORT, () => {
  console.log(`🌐 VB Groups frontend server running on port ${PORT}`);
  console.log(`📂 Serving files from: ${DIST_DIR}`);
}); 
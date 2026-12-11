const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'data', 'db.json');

// Initialize Database if not exists
if (!fs.existsSync(DB_FILE)) {
  const initialDb = {
    users: [],
    orders: [
      {
        id: 'MEE-984210',
        date: '04 Nov 2026',
        status: 'Shipped',
        total: 349,
        payment: 'Cash On Delivery',
        items: [
          {
            id: 'prod-001',
            title: 'Aagyeyi Graceful Embroidered Georgette Saree With Blouse',
            price: 349,
            quantity: 1,
            size: 'Free Size',
            image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'
          }
        ]
      }
    ],
    suppliers: [],
    otps: {}
  };
  fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf-8');
}

function readDb() {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  } catch (err) {
    return { users: [], orders: [], suppliers: [], otps: {} };
  }
}

function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Database write error:', err);
  }
}

// MIME Types for Static Files
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp'
};

// Helper: Parse JSON Body
function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        resolve({});
      }
    });
    req.on('error', reject);
  });
}

// Server Dispatcher
const server = http.createServer(async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const [pathname, queryString] = req.url.split('?');

  // ==========================================
  // BACKEND REST API ENDPOINTS
  // ==========================================
  if (pathname.startsWith('/api/')) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    // 1. Healthcheck / API status
    if (pathname === '/api/health' && req.method === 'GET') {
      res.writeHead(200);
      return res.end(JSON.stringify({ status: 'OK', message: 'Meesho Backend API is Live & Healthy!' }));
    }

    // 2. GET /api/orders (Fetch all saved orders)
    if (pathname === '/api/orders' && req.method === 'GET') {
      const db = readDb();
      res.writeHead(200);
      return res.end(JSON.stringify({ success: true, count: db.orders.length, data: db.orders }));
    }

    // 3. POST /api/orders (Create new order)
    if (pathname === '/api/orders' && req.method === 'POST') {
      const body = await parseJsonBody(req);
      const db = readDb();

      const newOrder = {
        id: 'MEE-' + Math.floor(100000 + Math.random() * 900000),
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        status: 'Placed',
        total: body.total || 0,
        payment: body.payment || 'Cash On Delivery',
        address: body.address || null,
        items: body.items || [],
        createdAt: new Date().toISOString()
      };

      db.orders.unshift(newOrder);
      writeDb(db);

      res.writeHead(201);
      return res.end(JSON.stringify({ success: true, message: 'Order placed successfully', order: newOrder }));
    }

    // 4. POST /api/auth/send-otp
    if (pathname === '/api/auth/send-otp' && req.method === 'POST') {
      const body = await parseJsonBody(req);
      const phone = body.phone;
      if (!phone || phone.length < 10) {
        res.writeHead(400);
        return res.end(JSON.stringify({ success: false, message: 'Invalid phone number' }));
      }

      const otp = '123456'; // Simulated instant OTP
      const db = readDb();
      db.otps[phone] = otp;
      writeDb(db);

      res.writeHead(200);
      return res.end(JSON.stringify({
        success: true,
        message: `OTP sent to +91 ${phone}`,
        demoOtp: otp
      }));
    }

    // 5. POST /api/auth/verify-otp
    if (pathname === '/api/auth/verify-otp' && req.method === 'POST') {
      const body = await parseJsonBody(req);
      const { phone, otp } = body;

      const db = readDb();
      if (otp === '123456' || db.otps[phone] === otp) {
        let user = db.users.find(u => u.phone === phone);
        if (!user) {
          user = {
            id: 'USR-' + Date.now(),
            phone: phone,
            name: 'Customer ' + phone.slice(-4),
            joinedAt: new Date().toISOString()
          };
          db.users.push(user);
          writeDb(db);
        }

        res.writeHead(200);
        return res.end(JSON.stringify({
          success: true,
          message: 'Logged in successfully',
          user: user
        }));
      } else {
        res.writeHead(400);
        return res.end(JSON.stringify({ success: false, message: 'Invalid OTP' }));
      }
    }

    // 6. POST /api/supplier/register
    if (pathname === '/api/supplier/register' && req.method === 'POST') {
      const body = await parseJsonBody(req);
      const db = readDb();

      const lead = {
        id: 'SUP-' + Date.now(),
        ...body,
        registeredAt: new Date().toISOString()
      };
      db.suppliers.push(lead);
      writeDb(db);

      res.writeHead(201);
      return res.end(JSON.stringify({
        success: true,
        message: 'Supplier registration received! Our onboarding team will call you within 24 hours.'
      }));
    }

    // 7. POST /api/pincode/check
    if (pathname === '/api/pincode/check' && req.method === 'POST') {
      const body = await parseJsonBody(req);
      const pincode = body.pincode;

      if (!/^\d{6}$/.test(pincode)) {
        res.writeHead(400);
        return res.end(JSON.stringify({ success: false, message: 'Invalid 6-digit Pincode' }));
      }

      const deliveryDate = new Date(Date.now() + 86400000 * 3).toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'short'
      });

      res.writeHead(200);
      return res.end(JSON.stringify({
        success: true,
        pincode: pincode,
        deliveryDate: deliveryDate,
        freeDelivery: true,
        codAvailable: true
      }));
    }

    // 404 for unknown API
    res.writeHead(404);
    return res.end(JSON.stringify({ success: false, message: 'API Route Not Found' }));
  }

  // ==========================================
  // STATIC FILE SERVING (Frontend UI)
  // ==========================================
  let reqUrl = pathname;
  if (reqUrl === '/') reqUrl = '/index.html';

  const filePath = path.join(__dirname, reqUrl);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`<h1>404 Not Found</h1><p>The file ${reqUrl} was not found on this server.</p>`);
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end(`Server Error: ${err.code}`);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

server.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`🛍️  Meesho Backend & Frontend Server is LIVE!`);
  console.log(`🌐  Local URL: http://localhost:${PORT}`);
  console.log(`🔌  API Base:  http://localhost:${PORT}/api/health`);
  console.log(`=================================================`);
});

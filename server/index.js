require('dotenv').config();           // ← load .env before anything else

const express  = require('express');
const cors     = require('cors');
const bcrypt   = require('bcryptjs');
const { initDatabase, getPool } = require('./db');

const app  = express();
const PORT = 5000;

app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:5173', 'http://127.0.0.1:3000'] }));
app.use(express.json({ limit: '20mb' })); // raised for base64 image/video messages


/* ══════════════════════════════════════════════════════════════════════
   AUTH ROUTES
══════════════════════════════════════════════════════════════════════ */

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password || !role) return res.status(400).json({ error: 'email, password and role are required.' });

  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) return res.status(401).json({ error: 'Invalid credentials.' });

    const user = rows[0];
    if (user.role !== role) return res.status(403).json({ error: `Account is not a ${role} account.` });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials.' });

    // Return user without password
    const { password: _, ...safeUser } = user;
    res.json({ success: true, user: safeUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// POST /api/auth/signup
app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password, role, city, phone_number } = req.body;
  if (!email || !password || !role || !name) return res.status(400).json({ error: 'All fields are required.' });

  try {
    const pool = getPool();
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) return res.status(409).json({ error: 'Email already registered.' });

    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, role, city, phone_number, verified) VALUES (?, ?, ?, ?, ?, ?, 0)',
      [name, email, hash, role, city || '', phone_number || '']
    );
    const [newUser] = await pool.query('SELECT id, name, email, role, city, phone_number, verified, created_at FROM users WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, user: newUser[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error.' });
  }
});

/* ══════════════════════════════════════════════════════════════════════
   PRODUCT ROUTES
══════════════════════════════════════════════════════════════════════ */

// GET /api/products  — optional ?brand= ?search= ?seller_email=
app.get('/api/products', async (req, res) => {
  try {
    const pool = getPool();
    let sql    = 'SELECT * FROM products WHERE 1=1';
    const vals = [];

    if (req.query.brand) {
      sql += ' AND brand = ?';
      vals.push(req.query.brand);
    }
    if (req.query.search) {
      sql += ' AND (name LIKE ? OR brand LIKE ? OR city LIKE ?)';
      const q = `%${req.query.search}%`;
      vals.push(q, q, q);
    }
    if (req.query.seller_email) {
      sql += ' AND seller_email = ?';
      vals.push(req.query.seller_email);
    }

    sql += ' ORDER BY created_at DESC';
    const [rows] = await pool.query(sql, vals);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// GET /api/products/:id
app.get('/api/products/:id', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Product not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

// POST /api/products  — add new listing
app.post('/api/products', async (req, res) => {
  const { name, brand, price, condition_s, city, seller_name, seller_email, image_url, tag } = req.body;
  if (!name || !brand || !price) return res.status(400).json({ error: 'name, brand and price are required.' });

  const priceNum = parseInt(price.toString().replace(/[^0-9]/g, ''), 10);
  const price_f  = 'PKR ' + priceNum.toLocaleString('en-PK');

  try {
    const pool = getPool();
    const [result] = await pool.query(
      `INSERT INTO products (name, brand, price, price_f, condition_s, city, seller_name, seller_email, image_url, tag, rating, reviews, verified)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0.0, 0, 0)`,
      [name, brand, priceNum, price_f, condition_s || 'New', city || '', seller_name || '', seller_email || '', image_url || null, tag || '']
    );
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// DELETE /api/products/:id  — seller deletes own product OR admin deletes any
app.delete('/api/products/:id', async (req, res) => {
  const { seller_email, role } = req.body;
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Product not found.' });

    const product = rows[0];
    // Only allow if admin OR the seller who owns it
    if (role !== 'admin' && product.seller_email !== seller_email) {
      return res.status(403).json({ error: 'Not authorised to delete this product.' });
    }

    await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error.' });
  }
});

/* ══════════════════════════════════════════════════════════════════════
   USERS ROUTES  (Admin only)
══════════════════════════════════════════════════════════════════════ */

// GET /api/users
app.get('/api/users', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT id, name, email, role, city, phone_number, verified, created_at FROM users ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

// DELETE /api/users/:id
app.delete('/api/users/:id', async (req, res) => {
  try {
    const pool = getPool();
    await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

// PATCH /api/users/:id/verify
app.patch('/api/users/:id/verify', async (req, res) => {
  try {
    const pool = getPool();
    await pool.query('UPDATE users SET verified = 1 WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

/* ══════════════════════════════════════════════════════════════════════
   CHAT ROUTES
══════════════════════════════════════════════════════════════════════ */

// GET /api/chats?user_email=
app.get('/api/chats', async (req, res) => {
  const { user_email } = req.query;
  if (!user_email) return res.status(400).json({ error: 'user_email required.' });
  try {
    const pool = getPool();
    const [chats] = await pool.query(
      'SELECT * FROM chats WHERE user_email = ? ORDER BY created_at DESC', [user_email]
    );
    // attach last message to each chat for sidebar preview
    for (const chat of chats) {
      const [msgs] = await pool.query(
        'SELECT * FROM chat_messages WHERE chat_id = ? ORDER BY created_at DESC LIMIT 1', [chat.id]
      );
      chat.lastMsg = msgs[0] || null;
    }
    res.json(chats);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error.' }); }
});

// POST /api/chats  — create or return existing
app.post('/api/chats', async (req, res) => {
  const { user_email, contact_name, product_name } = req.body;
  if (!user_email || !contact_name) return res.status(400).json({ error: 'user_email and contact_name required.' });
  try {
    const pool = getPool();
    const [existing] = await pool.query(
      'SELECT * FROM chats WHERE user_email = ? AND contact_name = ? AND product_name = ?',
      [user_email, contact_name, product_name || '']
    );
    if (existing.length > 0) return res.json({ ...existing[0], lastMsg: null });
    const [result] = await pool.query(
      'INSERT INTO chats (user_email, contact_name, product_name) VALUES (?, ?, ?)',
      [user_email, contact_name, product_name || '']
    );
    const [rows] = await pool.query('SELECT * FROM chats WHERE id = ?', [result.insertId]);
    res.status(201).json({ ...rows[0], lastMsg: null });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error.' }); }
});

// DELETE /api/chats/:id
app.delete('/api/chats/:id', async (req, res) => {
  try {
    const pool = getPool();
    await pool.query('DELETE FROM chats WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: 'Server error.' }); }
});

// GET /api/chats/:id/messages
app.get('/api/chats/:id/messages', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query(
      'SELECT * FROM chat_messages WHERE chat_id = ? ORDER BY created_at ASC', [req.params.id]
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ error: 'Server error.' }); }
});

// POST /api/chats/:id/messages
app.post('/api/chats/:id/messages', async (req, res) => {
  const { sender, msg_type, content, mime_type, time_str, status } = req.body;
  try {
    const pool = getPool();
    const [result] = await pool.query(
      `INSERT INTO chat_messages (chat_id, sender, msg_type, content, mime_type, time_str, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.params.id, sender || 'me', msg_type || 'text', content, mime_type || '', time_str, status || 'sent']
    );
    if (sender === 'them') {
      await pool.query('UPDATE chats SET unread = unread + 1 WHERE id = ?', [req.params.id]);
    }
    const [rows] = await pool.query('SELECT * FROM chat_messages WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error.' }); }
});

// PATCH /api/chats/:id/read  — mark all messages read
app.patch('/api/chats/:id/read', async (req, res) => {
  try {
    await getPool().query('UPDATE chats SET unread = 0 WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: 'Server error.' }); }
});

/* ══════════════════════════════════════════════════════════════════════
   WISHLIST ROUTES
══════════════════════════════════════════════════════════════════════ */

// GET /api/wishlist?user_email=
app.get('/api/wishlist', async (req, res) => {
  const { user_email } = req.query;
  if (!user_email) return res.status(400).json({ error: 'user_email required.' });
  try {
    const [rows] = await getPool().query(
      'SELECT product_id FROM wishlist WHERE user_email = ?', [user_email]
    );
    res.json(rows.map(r => r.product_id));
  } catch (err) { res.status(500).json({ error: 'Server error.' }); }
});

// POST /api/wishlist
app.post('/api/wishlist', async (req, res) => {
  const { user_email, product_id } = req.body;
  if (!user_email || !product_id) return res.status(400).json({ error: 'user_email and product_id required.' });
  try {
    await getPool().query(
      'INSERT IGNORE INTO wishlist (user_email, product_id) VALUES (?, ?)', [user_email, product_id]
    );
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: 'Server error.' }); }
});

// DELETE /api/wishlist/:product_id
app.delete('/api/wishlist/:product_id', async (req, res) => {
  const { user_email } = req.body;
  if (!user_email) return res.status(400).json({ error: 'user_email required.' });
  try {
    await getPool().query(
      'DELETE FROM wishlist WHERE user_email = ? AND product_id = ?', [user_email, req.params.product_id]
    );
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: 'Server error.' }); }
});

/* ══════════════════════════════════════════════════════════════════════
   ORDER ROUTES
══════════════════════════════════════════════════════════════════════ */

// GET /api/orders  — return all orders (admin) or filtered by buyer_email
app.get('/api/orders', async (req, res) => {
  try {
    const pool = getPool();
    let sql = 'SELECT * FROM orders';
    const vals = [];
    if (req.query.buyer_email) {
      sql += ' WHERE buyer_email = ?';
      vals.push(req.query.buyer_email);
    }
    sql += ' ORDER BY created_at DESC';
    const [rows] = await pool.query(sql, vals);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// POST /api/orders  — place a new order (buyer checkout)
app.post('/api/orders', async (req, res) => {
  const { buyer_email, buyer_name, product_id, product_name, amount, payment_method } = req.body;
  if (!buyer_email || !product_id || !amount) {
    return res.status(400).json({ error: 'buyer_email, product_id and amount are required.' });
  }
  try {
    const pool = getPool();
    const amountNum = parseInt(amount.toString().replace(/[^0-9]/g, ''), 10);
    const amount_f  = 'PKR ' + amountNum.toLocaleString('en-PK');
    const order_ref = '#' + Math.floor(100000 + Math.random() * 900000);
    const [result] = await pool.query(
      `INSERT INTO orders (order_ref, buyer_email, buyer_name, product_id, product_name, amount, amount_f, payment_method, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'In Progress')`,
      [order_ref, buyer_email, buyer_name || '', product_id, product_name || '', amountNum, amount_f, payment_method || 'Cash']
    );
    const [rows] = await pool.query('SELECT * FROM orders WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// PATCH /api/orders/:id/status  — update order status
app.patch('/api/orders/:id/status', async (req, res) => {
  const { status } = req.body;
  const allowed = ['In Progress', 'Complete', 'Waiting', 'Cancelled'];
  if (!status || !allowed.includes(status)) {
    return res.status(400).json({ error: 'Invalid status.' });
  }
  try {
    await getPool().query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// GET /api/stats  — aggregate dashboard stats
app.get('/api/stats', async (req, res) => {
  try {
    const pool = getPool();
    const [[{ totalOrders }]]  = await pool.query('SELECT COUNT(*) AS totalOrders FROM orders');
    const [[{ totalRevenue }]] = await pool.query('SELECT IFNULL(SUM(amount),0) AS totalRevenue FROM orders WHERE status = "Complete"');
    const [[{ totalProducts }]]= await pool.query('SELECT COUNT(*) AS totalProducts FROM products');
    const [[{ totalUsers }]]   = await pool.query('SELECT COUNT(*) AS totalUsers FROM users WHERE role != "admin"');
    res.json({ totalOrders, totalRevenue, totalProducts, totalUsers });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error.' });
  }
});

/* ══════════════════════════════════════════════════════════════════════
   STARTUP
══════════════════════════════════════════════════════════════════════ */
initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 MobiMarket API running at http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Failed to initialise DB:', err.message || err);
    process.exit(1);
  });

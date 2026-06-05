const mysql = require('mysql2/promise');

// ── Connection config ──────────────────────────────────────────────────────
// Reads from environment variables if set, otherwise falls back to defaults
// for a standard local XAMPP / MySQL install with the "mobimarket" database.
const DB_CONFIG = {
  host     : process.env.DB_HOST     || 'localhost',
  port     : parseInt(process.env.DB_PORT || '3306', 10),
  user     : process.env.DB_USER     || 'root',
  password : process.env.DB_PASSWORD || '',          // default XAMPP root has no password
  database : process.env.DB_NAME     || 'mobimarket',
  waitForConnections : true,
  connectionLimit    : 10,
  queueLimit         : 0,
};

let pool = null;

/**
 * Returns the shared connection pool.
 * Throws if initDatabase() has not been called yet.
 */
function getPool() {
  if (!pool) throw new Error('Database not initialised — call initDatabase() first.');
  return pool;
}

/**
 * Creates the connection pool, verifies connectivity, and ensures
 * the required tables exist (CREATE TABLE IF NOT EXISTS).
 */
async function initDatabase() {
  const { database, ...configWithoutDb } = DB_CONFIG;

  const maxRetries = 10;
  const retryDelayMs = 2000;
  let attempt = 0;
  let conn = null;

  while (attempt < maxRetries) {
    try {
      attempt++;
      // Attempt connection to MySQL server (without specifying DB name)
      conn = await mysql.createConnection(configWithoutDb);
      break; // Success!
    } catch (err) {
      console.warn(`⚠️ MySQL connection attempt ${attempt}/${maxRetries} failed: ${err.message}. Retrying in ${retryDelayMs / 1000}s...`);
      if (attempt >= maxRetries) {
        console.error("❌ Max database connection retries reached.");
        throw err;
      }
      await new Promise(resolve => setTimeout(resolve, retryDelayMs));
    }
  }

  // Auto-create database if it doesn't exist
  try {
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${database}\``);
    await conn.end();
  } catch (err) {
    console.error(`❌ Failed to create database "${database}":`, err.message);
    if (conn) {
      try { await conn.end(); } catch (_) {}
    }
    throw err;
  }

  // Create pool targeting the schema
  pool = mysql.createPool(DB_CONFIG);

  // Quick connectivity test
  const poolConn = await pool.getConnection();
  console.log(`✅ Connected to MySQL  →  database: "${DB_CONFIG.database}"  host: ${DB_CONFIG.host}:${DB_CONFIG.port}`);
  poolConn.release();

  // ── users table ─────────────────────────────────────────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id           INT          AUTO_INCREMENT PRIMARY KEY,
      name         VARCHAR(120) NOT NULL,
      email        VARCHAR(180) NOT NULL UNIQUE,
      password     VARCHAR(255) NOT NULL,
      role         ENUM('buyer','seller','admin') NOT NULL DEFAULT 'buyer',
      city         VARCHAR(100) DEFAULT '',
      phone_number VARCHAR(30)  DEFAULT '',
      verified     TINYINT(1)   NOT NULL DEFAULT 0,
      created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // ── products table ───────────────────────────────────────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id           INT          AUTO_INCREMENT PRIMARY KEY,
      name         VARCHAR(200) NOT NULL,
      brand        VARCHAR(80)  NOT NULL,
      price        INT          NOT NULL DEFAULT 0,
      price_f      VARCHAR(40)  DEFAULT '',
      condition_s  VARCHAR(20)  DEFAULT 'New',
      city         VARCHAR(100) DEFAULT '',
      seller_name  VARCHAR(120) DEFAULT '',
      seller_email VARCHAR(180) DEFAULT '',
      image_url    TEXT,
      tag          VARCHAR(20)  DEFAULT '',
      rating       DECIMAL(3,1) NOT NULL DEFAULT 0.0,
      reviews      INT          NOT NULL DEFAULT 0,
      verified     TINYINT(1)   NOT NULL DEFAULT 0,
      created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // ── chats table ──────────────────────────────────────────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS chats (
      id           INT          AUTO_INCREMENT PRIMARY KEY,
      user_email   VARCHAR(180) NOT NULL,
      contact_name VARCHAR(120) NOT NULL,
      product_name VARCHAR(200) NOT NULL DEFAULT '',
      unread       INT          NOT NULL DEFAULT 0,
      created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_chats_user (user_email)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // ── chat_messages table ──────────────────────────────────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS chat_messages (
      id         INT          AUTO_INCREMENT PRIMARY KEY,
      chat_id    INT          NOT NULL,
      sender     VARCHAR(10)  NOT NULL DEFAULT 'me',
      msg_type   VARCHAR(10)  NOT NULL DEFAULT 'text',
      content    LONGTEXT,
      mime_type  VARCHAR(60)  DEFAULT '',
      time_str   VARCHAR(20)  NOT NULL,
      status     VARCHAR(20)  DEFAULT 'sent',
      created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // ── wishlist table ───────────────────────────────────────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS wishlist (
      id           INT          AUTO_INCREMENT PRIMARY KEY,
      user_email   VARCHAR(180) NOT NULL,
      product_id   INT          NOT NULL,
      created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY uq_wish (user_email, product_id),
      INDEX idx_wish_email (user_email)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // ── orders table ─────────────────────────────────────────────────────────
  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id             INT          AUTO_INCREMENT PRIMARY KEY,
      order_ref      VARCHAR(20)  NOT NULL,
      buyer_email    VARCHAR(180) NOT NULL,
      buyer_name     VARCHAR(120) DEFAULT '',
      product_id     INT          NOT NULL,
      product_name   VARCHAR(200) DEFAULT '',
      amount         INT          NOT NULL DEFAULT 0,
      amount_f       VARCHAR(40)  DEFAULT '',
      payment_method VARCHAR(40)  DEFAULT 'Cash',
      status         VARCHAR(20)  NOT NULL DEFAULT 'In Progress',
      created_at     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_orders_buyer (buyer_email),
      INDEX idx_orders_product (product_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // ── Seed default products if empty ────────────────────────────────────────
  const [prodCount] = await pool.query('SELECT COUNT(*) AS count FROM products');
  if (prodCount[0].count === 0) {
    console.log('🌱 Database products table is empty. Seeding initial products...');
    const seedPhones = [
      { name:"iPhone 15 Pro Max",       brand:"Apple",   price:380000, price_f:"PKR 3,80,000", condition_s:"New",  rating:4.9, reviews:124, city:"Lahore",     seller_name:"Ahmed Ali",    seller_email:"ahmedali@gmail.com",    verified:1,  tag:"HOT" },
      { name:"iPhone 14 Pro",            brand:"Apple",   price:280000, price_f:"PKR 2,80,000", condition_s:"Used", rating:4.7, reviews:89,  city:"Karachi",    seller_name:"Sara Khan",    seller_email:"sarakhan@gmail.com",    verified:1,  tag:"" },
      { name:"Samsung Galaxy S24 Ultra", brand:"Samsung", price:295000, price_f:"PKR 2,95,000", condition_s:"New",  rating:4.8, reviews:201, city:"Islamabad",  seller_name:"Usman Tariq",  seller_email:"usmantariq@gmail.com",  verified:1,  tag:"HOT" },
      { name:"Samsung Galaxy A55",       brand:"Samsung", price:72000,  price_f:"PKR 72,000",   condition_s:"New",  rating:4.5, reviews:67,  city:"Lahore",     seller_name:"Ali Raza",     seller_email:"aliraza@gmail.com",     verified:0, tag:"NEW" },
      { name:"Xiaomi 14 Ultra",          brand:"Xiaomi",  price:145000, price_f:"PKR 1,45,000", condition_s:"New",  rating:4.6, reviews:88,  city:"Faisalabad", seller_name:"Hassan Malik", seller_email:"hassanmalik@gmail.com", verified:1,  tag:"" },
      { name:"Redmi Note 13 Pro",        brand:"Xiaomi",  price:55000,  price_f:"PKR 55,000",   condition_s:"Used", rating:4.3, reviews:43,  city:"Multan",     seller_name:"Bilal Ahmad",  seller_email:"bilalahmad@gmail.com",  verified:0, tag:"" },
      { name:"OnePlus 12 Pro",           brand:"OnePlus", price:165000, price_f:"PKR 1,65,000", condition_s:"New",  rating:4.7, reviews:112, city:"Karachi",    seller_name:"Zara Hussain", seller_email:"zarahussain@gmail.com", verified:1,  tag:"NEW" },
      { name:"Oppo Find X7 Ultra",       brand:"Oppo",    price:195000, price_f:"PKR 1,95,000", condition_s:"New",  rating:4.6, reviews:56,  city:"Lahore",     seller_name:"Imran Khan",   seller_email:"imrankhan@gmail.com",   verified:1,  tag:"" },
      { name:"Vivo X100 Pro",            brand:"Vivo",    price:175000, price_f:"PKR 1,75,000", condition_s:"New",  rating:4.5, reviews:34,  city:"Rawalpindi", seller_name:"Nadia Mir",    seller_email:"nadiamir@gmail.com",    verified:1,  tag:"" },
      { name:"Realme GT 6 Pro",          brand:"Realme",  price:92000,  price_f:"PKR 92,000",   condition_s:"New",  rating:4.4, reviews:78,  city:"Peshawar",   seller_name:"Tariq Mehmood",seller_email:"tariqmehmood@gmail.com",verified:0, tag:"" },
      { name:"Google Pixel 8 Pro",       brand:"Google",  price:215000, price_f:"PKR 2,15,000", condition_s:"New",  rating:4.8, reviews:45,  city:"Islamabad",  seller_name:"Faiza Iqbal",  seller_email:"faizaiqbal@gmail.com",  verified:1,  tag:"" },
      { name:"Nokia G42 5G",             brand:"Nokia",   price:35000,  price_f:"PKR 35,000",   condition_s:"Used", rating:4.0, reviews:29,  city:"Sialkot",    seller_name:"Shahid Rana",  seller_email:"shahidrana@gmail.com",  verified:0, tag:"" },
      { name:"iPhone 13",                brand:"Apple",   price:180000, price_f:"PKR 1,80,000", condition_s:"Used", rating:4.6, reviews:112, city:"Lahore",     seller_name:"Qasim Zafar",  seller_email:"qasimzafar@gmail.com",  verified:1,  tag:"" },
      { name:"Samsung Galaxy Z Fold 5",  brand:"Samsung", price:420000, price_f:"PKR 4,20,000", condition_s:"New",  rating:4.8, reviews:84,  city:"Islamabad",  seller_name:"Ahsan Waqar",  seller_email:"ahsanwaqar@gmail.com",  verified:1,  tag:"HOT" },
      { name:"Motorola Edge 40",         brand:"Motorola",price:95000,  price_f:"PKR 95,000",   condition_s:"New",  rating:4.4, reviews:31,  city:"Karachi",    seller_name:"Babar Azam",   seller_email:"babarazam@gmail.com",   verified:0, tag:"" },
      { name:"Infinix Zero 30",          brand:"Infinix", price:65000,  price_f:"PKR 65,000",   condition_s:"New",  rating:4.2, reviews:50,  city:"Rawalpindi", seller_name:"Khurram Ali",  seller_email:"khurramali@gmail.com",  verified:0, tag:"NEW" },
      { name:"Tecno Camon 20 Pro",       brand:"Tecno",   price:58000,  price_f:"PKR 58,000",   condition_s:"Used", rating:4.1, reviews:24,  city:"Multan",     seller_name:"Hamid Raza",   seller_email:"hamidraza@gmail.com",   verified:0, tag:"" },
      { name:"Nothing Phone (2)",        brand:"Nothing", price:150000, price_f:"PKR 1,50,000", condition_s:"New",  rating:4.7, reviews:198, city:"Lahore",     seller_name:"Saqib Shah",   seller_email:"saqibshah@gmail.com",   verified:1,  tag:"" },
      { name:"Sony Xperia 1 V",          brand:"Sony",    price:310000, price_f:"PKR 3,10,000", condition_s:"New",  rating:4.9, reviews:42,  city:"Islamabad",  seller_name:"Muneeb Tariq", seller_email:"muneebtariq@gmail.com", verified:1,  tag:"" },
      { name:"Asus ROG Phone 8",         brand:"Asus",    price:290000, price_f:"PKR 2,90,000", condition_s:"New",  rating:4.8, reviews:97,  city:"Karachi",    seller_name:"Zainab Malik", seller_email:"zainabmalik@gmail.com", verified:1,  tag:"HOT" },
      { name:"iPhone 12 Mini",           brand:"Apple",   price:110000, price_f:"PKR 1,10,000", condition_s:"Used", rating:4.5, reviews:182, city:"Sialkot",    seller_name:"Usman Ghani",  seller_email:"usmanghani@gmail.com",  verified:0, tag:"" },
      { name:"Samsung Galaxy A15",       brand:"Samsung", price:45000,  price_f:"PKR 45,000",   condition_s:"New",  rating:4.3, reviews:61,  city:"Peshawar",   seller_name:"Tariq Aziz",   seller_email:"tariqaziz@gmail.com",   verified:0, tag:"" },
    ];
    for (const phone of seedPhones) {
      await pool.query(
        `INSERT INTO products (name, brand, price, price_f, condition_s, city, seller_name, seller_email, rating, reviews, verified, tag)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [phone.name, phone.brand, phone.price, phone.price_f, phone.condition_s, phone.city, phone.seller_name, phone.seller_email, phone.rating, phone.reviews, phone.verified, phone.tag]
      );
    }
    console.log('🌱 Successfully seeded products!');
  }

  // ── Seed default users if empty ───────────────────────────────────────────
  const [userCount] = await pool.query('SELECT COUNT(*) AS count FROM users');
  if (userCount[0].count === 0) {
    console.log('🌱 Seeding initial user accounts...');
    const bcrypt = require('bcryptjs');
    const adminPass = await bcrypt.hash('admin123', 10);
    const sellerPass = await bcrypt.hash('seller123', 10);
    const buyerPass = await bcrypt.hash('buyer123', 10);

    await pool.query(
      `INSERT INTO users (name, email, password, role, city, phone_number, verified)
       VALUES 
       ('System Admin', 'admin@mobimarket.com', ?, 'admin', 'Lahore', '03001234567', 1),
       ('Muhammad Musa (Seller)', 'musa@gmail.com', ?, 'seller', 'Jauharabad', '03217654321', 1),
       ('Bilal Buyer', 'buyer@gmail.com', ?, 'buyer', 'Karachi', '03129876543', 1)`,
      [adminPass, sellerPass, buyerPass]
    );
    console.log('🌱 Successfully seeded user accounts!');
  }

  console.log('📋 Tables verified / created.');
}

module.exports = { initDatabase, getPool };
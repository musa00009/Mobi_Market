const bcrypt = require('bcryptjs');
const { initDatabase, getPool } = require('./db');

// ── Dummy accounts ──────────────────────────────────────────────────
const USERS = [
  { name: 'Buyer Demo',  email: 'buyer@mobimarket.pk',  password: 'buyer123',  role: 'buyer',  city: 'Lahore'    },
  { name: 'Seller Demo', email: 'seller@mobimarket.pk', password: 'seller123', role: 'seller', city: 'Karachi'   },
  { name: 'Admin Demo',  email: 'admin@mobimarket.pk',  password: 'admin123',  role: 'admin',  city: 'Islamabad' },
];

// ── All existing phones from constants/phones.js ────────────────────
const PHONES = [
  { name:'iPhone 15 Pro Max',       brand:'Apple',   price:380000, price_f:'PKR 3,80,000', condition_s:'New',  rating:4.9, reviews:124, city:'Lahore',     seller_name:'Ahmed Ali',     seller_email:'seller1@demo.pk', verified:1, tag:'HOT'  },
  { name:'iPhone 14 Pro',           brand:'Apple',   price:280000, price_f:'PKR 2,80,000', condition_s:'Used', rating:4.7, reviews:89,  city:'Karachi',    seller_name:'Sara Khan',     seller_email:'seller2@demo.pk', verified:1, tag:''     },
  { name:'Samsung Galaxy S24 Ultra',brand:'Samsung', price:295000, price_f:'PKR 2,95,000', condition_s:'New',  rating:4.8, reviews:201, city:'Islamabad',  seller_name:'Usman Tariq',   seller_email:'seller3@demo.pk', verified:1, tag:'HOT'  },
  { name:'Samsung Galaxy A55',      brand:'Samsung', price:72000,  price_f:'PKR 72,000',   condition_s:'New',  rating:4.5, reviews:67,  city:'Lahore',     seller_name:'Ali Raza',      seller_email:'seller4@demo.pk', verified:0, tag:'NEW'  },
  { name:'Xiaomi 14 Ultra',         brand:'Xiaomi',  price:145000, price_f:'PKR 1,45,000', condition_s:'New',  rating:4.6, reviews:88,  city:'Faisalabad', seller_name:'Hassan Malik',  seller_email:'seller5@demo.pk', verified:1, tag:''     },
  { name:'Redmi Note 13 Pro',       brand:'Xiaomi',  price:55000,  price_f:'PKR 55,000',   condition_s:'Used', rating:4.3, reviews:43,  city:'Multan',     seller_name:'Bilal Ahmad',   seller_email:'seller6@demo.pk', verified:0, tag:''     },
  { name:'OnePlus 12 Pro',          brand:'OnePlus', price:165000, price_f:'PKR 1,65,000', condition_s:'New',  rating:4.7, reviews:112, city:'Karachi',    seller_name:'Zara Hussain',  seller_email:'seller7@demo.pk', verified:1, tag:'NEW'  },
  { name:'Oppo Find X7 Ultra',      brand:'Oppo',    price:195000, price_f:'PKR 1,95,000', condition_s:'New',  rating:4.6, reviews:56,  city:'Lahore',     seller_name:'Imran Khan',    seller_email:'seller8@demo.pk', verified:1, tag:''     },
  { name:'Vivo X100 Pro',           brand:'Vivo',    price:175000, price_f:'PKR 1,75,000', condition_s:'New',  rating:4.5, reviews:34,  city:'Rawalpindi', seller_name:'Nadia Mir',     seller_email:'seller9@demo.pk', verified:1, tag:''     },
  { name:'Realme GT 6 Pro',         brand:'Realme',  price:92000,  price_f:'PKR 92,000',   condition_s:'New',  rating:4.4, reviews:78,  city:'Peshawar',   seller_name:'Tariq Mehmood', seller_email:'seller10@demo.pk',verified:0, tag:''     },
  { name:'Google Pixel 8 Pro',      brand:'Google',  price:215000, price_f:'PKR 2,15,000', condition_s:'New',  rating:4.8, reviews:45,  city:'Islamabad',  seller_name:'Faiza Iqbal',   seller_email:'seller11@demo.pk',verified:1, tag:''     },
  { name:'Nokia G42 5G',            brand:'Nokia',   price:35000,  price_f:'PKR 35,000',   condition_s:'Used', rating:4.0, reviews:29,  city:'Sialkot',    seller_name:'Shahid Rana',   seller_email:'seller12@demo.pk',verified:0, tag:''     },
  { name:'iPhone 13',               brand:'Apple',   price:180000, price_f:'PKR 1,80,000', condition_s:'Used', rating:4.6, reviews:112, city:'Lahore',     seller_name:'Qasim Zafar',   seller_email:'seller13@demo.pk',verified:1, tag:''     },
  { name:'Samsung Galaxy Z Fold 5', brand:'Samsung', price:420000, price_f:'PKR 4,20,000', condition_s:'New',  rating:4.8, reviews:84,  city:'Islamabad',  seller_name:'Ahsan Waqar',   seller_email:'seller14@demo.pk',verified:1, tag:'HOT'  },
  { name:'Motorola Edge 40',        brand:'Motorola',price:95000,  price_f:'PKR 95,000',   condition_s:'New',  rating:4.4, reviews:31,  city:'Karachi',    seller_name:'Babar Azam',    seller_email:'seller15@demo.pk',verified:0, tag:''     },
  { name:'Infinix Zero 30',         brand:'Infinix', price:65000,  price_f:'PKR 65,000',   condition_s:'New',  rating:4.2, reviews:50,  city:'Rawalpindi', seller_name:'Khurram Ali',   seller_email:'seller16@demo.pk',verified:0, tag:'NEW'  },
  { name:'Tecno Camon 20 Pro',      brand:'Tecno',   price:58000,  price_f:'PKR 58,000',   condition_s:'Used', rating:4.1, reviews:24,  city:'Multan',     seller_name:'Hamid Raza',    seller_email:'seller17@demo.pk',verified:0, tag:''     },
  { name:'Nothing Phone (2)',       brand:'Nothing', price:150000, price_f:'PKR 1,50,000', condition_s:'New',  rating:4.7, reviews:198, city:'Lahore',     seller_name:'Saqib Shah',    seller_email:'seller18@demo.pk',verified:1, tag:''     },
  { name:'Sony Xperia 1 V',         brand:'Sony',    price:310000, price_f:'PKR 3,10,000', condition_s:'New',  rating:4.9, reviews:42,  city:'Islamabad',  seller_name:'Muneeb Tariq',  seller_email:'seller19@demo.pk',verified:1, tag:''     },
  { name:'Asus ROG Phone 8',        brand:'Asus',    price:290000, price_f:'PKR 2,90,000', condition_s:'New',  rating:4.8, reviews:97,  city:'Karachi',    seller_name:'Zainab Malik',  seller_email:'seller20@demo.pk',verified:1, tag:'HOT'  },
  { name:'iPhone 12 Mini',          brand:'Apple',   price:110000, price_f:'PKR 1,10,000', condition_s:'Used', rating:4.5, reviews:182, city:'Sialkot',    seller_name:'Usman Ghani',   seller_email:'seller21@demo.pk',verified:0, tag:''     },
  { name:'Samsung Galaxy A15',      brand:'Samsung', price:45000,  price_f:'PKR 45,000',   condition_s:'New',  rating:4.3, reviews:61,  city:'Peshawar',   seller_name:'Tariq Aziz',    seller_email:'seller22@demo.pk',verified:0, tag:''     },
];

async function seed() {
  await initDatabase();
  const pool = getPool();
  const conn = await pool.getConnection();

  try {
    // ── Seed users ───────────────────────────────────────────────────
    console.log('🌱 Seeding users...');
    for (const u of USERS) {
      const hash = await bcrypt.hash(u.password, 10);
      await conn.query(
        `INSERT INTO users (name, email, password, role, city, verified)
         VALUES (?, ?, ?, ?, ?, 1)
         ON DUPLICATE KEY UPDATE name=VALUES(name), role=VALUES(role)`,
        [u.name, u.email, hash, u.role, u.city]
      );
    }
    console.log(`  ✅ ${USERS.length} users seeded.`);

    // ── Seed products (only if table is empty) ───────────────────────
    const [rows] = await conn.query('SELECT COUNT(*) as cnt FROM products');
    if (rows[0].cnt === 0) {
      console.log('🌱 Seeding products...');
      for (const p of PHONES) {
        await conn.query(
          `INSERT INTO products (name, brand, price, price_f, condition_s, rating, reviews, city, seller_name, seller_email, verified, tag)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [p.name, p.brand, p.price, p.price_f, p.condition_s, p.rating, p.reviews, p.city, p.seller_name, p.seller_email, p.verified, p.tag]
        );
      }
      console.log(`  ✅ ${PHONES.length} products seeded.`);
    } else {
      console.log(`  ⏭️  Products table already has data — skipping seed.`);
    }

    console.log('\n🎉 Seed complete!');
  } finally {
    conn.release();
    process.exit(0);
  }
}

seed().catch(err => { console.error('❌ Seed error:', err.message); process.exit(1); });

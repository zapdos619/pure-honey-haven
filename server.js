const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize SQLite database
const db = new sqlite3.Database('honey_store.db');

// Create products table
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    description TEXT,
    image_url TEXT,
    weight TEXT,
    origin TEXT,
    stock_quantity INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Insert sample honey products if table is empty
  db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
    if (row.count === 0) {
      const sampleProducts = [
        {
          name: "Sundarban Raw Honey",
          price: 850,
          description: "Pure raw honey collected from the Sundarbans mangrove forest. Rich in minerals and completely unprocessed. Perfect for daily health benefits.",
          image_url: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400",
          weight: "500g",
          origin: "Sundarbans, Bangladesh",
          stock_quantity: 25
        },
        {
          name: "Litchi Honey",
          price: 750,
          description: "Sweet and aromatic litchi honey from Rajshahi. Light golden color with delicate floral notes. Excellent for breakfast and tea.",
          image_url: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400",
          weight: "500g",
          origin: "Rajshahi, Bangladesh",
          stock_quantity: 30
        },
        {
          name: "Black Cumin Honey",
          price: 950,
          description: "Premium black cumin (kalojeera) honey known for its medicinal properties. Dark amber color with a distinctive taste. Great for immunity.",
          image_url: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=400",
          weight: "250g",
          origin: "Bogura, Bangladesh",
          stock_quantity: 15
        },
        {
          name: "Mustard Flower Honey",
          price: 650,
          description: "Golden yellow honey from mustard flowers. Mild taste with slight spicy notes. Perfect for cooking and daily consumption.",
          image_url: "https://images.unsplash.com/photo-1516824711791-7d2b183e4f9c?w=400",
          weight: "1kg",
          origin: "Jessore, Bangladesh",
          stock_quantity: 40
        },
        {
          name: "Mixed Forest Honey",
          price: 800,
          description: "Wild honey from mixed forest flowers of Chittagong Hill Tracts. Complex flavor profile with natural antioxidants.",
          image_url: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400",
          weight: "500g",
          origin: "Chittagong Hill Tracts",
          stock_quantity: 20
        },
        {
          name: "Coconut Blossom Honey",
          price: 1200,
          description: "Rare coconut blossom honey with low glycemic index. Rich caramel taste and excellent for diabetic-friendly diets.",
          image_url: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400",
          weight: "250g",
          origin: "Barisal, Bangladesh",
          stock_quantity: 10
        }
      ];

      const stmt = db.prepare(`INSERT INTO products (name, price, description, image_url, weight, origin, stock_quantity) VALUES (?, ?, ?, ?, ?, ?, ?)`);
      sampleProducts.forEach(product => {
        stmt.run(product.name, product.price, product.description, product.image_url, product.weight, product.origin, product.stock_quantity);
      });
      stmt.finalize();
      console.log('Sample honey products added to database');
    }
  });
});

// API Routes

// Get all products
app.get('/api/products', (req, res) => {
  db.all("SELECT * FROM products ORDER BY created_at DESC", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const id = req.params.id;
  db.get("SELECT * FROM products WHERE id = ?", [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json(row);
  });
});

// Add new product (for admin)
app.post('/api/products', (req, res) => {
  const { name, price, description, image_url, weight, origin, stock_quantity } = req.body;
  
  if (!name || !price) {
    res.status(400).json({ error: 'Name and price are required' });
    return;
  }

  db.run(
    `INSERT INTO products (name, price, description, image_url, weight, origin, stock_quantity) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, price, description, image_url, weight, origin, stock_quantity || 0],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID, message: 'Product added successfully' });
    }
  );
});

// Update product (for admin)
app.put('/api/products/:id', (req, res) => {
  const id = req.params.id;
  const { name, price, description, image_url, weight, origin, stock_quantity } = req.body;
  
  db.run(
    `UPDATE products SET name = ?, price = ?, description = ?, image_url = ?, weight = ?, origin = ?, stock_quantity = ? WHERE id = ?`,
    [name, price, description, image_url, weight, origin, stock_quantity, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }
      res.json({ message: 'Product updated successfully' });
    }
  );
});

// Delete product (for admin)
app.delete('/api/products/:id', (req, res) => {
  const id = req.params.id;
  db.run("DELETE FROM products WHERE id = ?", [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json({ message: 'Product deleted successfully' });
  });
});

// Serve admin panel
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Pure Honey Haven server running on port ${PORT}`);
  console.log(`Visit: http://localhost:${PORT}`);
  console.log(`Admin panel: http://localhost:${PORT}/admin`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('Closing database connection...');
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Database connection closed.');
    process.exit(0);
  });
});
const express = require("express");
const path = require("path");
const app = express();
const port = 8000;
const sqlite3 = require("sqlite3");
const db = new sqlite3.Database(path.join(__dirname, "products.db"));

app.use(express.static("public"));
app.use(express.json());

db.exec(
  `
  DROP TABLE IF EXISTS Products;
  CREATE TABLE Products (
    ID INTEGER PRIMARY KEY AUTOINCREMENT,
    Produktnamn TEXT NOT NULL,
    Pris INTEGER NOT NULL CHECK (Pris >= 0),
    SKU TEXT NOT NULL,
    description TEXT
  );
`,
  (err) => {
    if (err) console.error("Kunde inte skapa tabellen:", err.message);
  },
);

app.post("/api/products", (req, res) => {
  const { name, price: rawPrice, sku, description } = req.body;
  const price = Number(rawPrice);

  if (price < 0) {
    return res
      .status(400)
      .json({ error: "Priset måste vara ett icke-negativt tal." });
  }

  const sql = `
        INSERT INTO Products (Produktnamn, Pris, SKU, description)
        VALUES (?, ?, ?, ?)
    `;

  db.run(sql, [name, price, sku, description], function (err) {
    if (err) {
      return res.status(400).json({ error: err.message });
    }

    res.status(201).json({
      message: "Produkten har sparats!",
      id: this.lastID,
    });
  });
});

app.get("/api/products", (req, res) => {
  db.all("SELECT * FROM Products", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

app.delete("/api/products/:id", (req, res) => {
  const id = req.params.id;

  db.run("DELETE FROM Products WHERE ID = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "Produkten har tagits bort!" });
  });
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

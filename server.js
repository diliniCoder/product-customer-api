const express = require("express")
const cors = require('cors');
const db = require("./database.js")
const app = express()
const HTTP_PORT = Number(process.env.PORT) || 8080
const allowedOrigins = (process.env.CORS_ALLOWED_ORIGINS || "http://localhost:8000,http://localhost:8080")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)

app.disable("x-powered-by")
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors({
    origin: allowedOrigins
}));



// Start server
app.listen(HTTP_PORT, () => {
    console.log("Server running on port %PORT%".replace("%PORT%", HTTP_PORT))
});

app.get("/api/products", (req, res) => {
    try {
        const sql = "select * from products"
        const params = []
        db.all(sql, params, (err, rows) => {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({
                "message": "success",
                "data": rows
            })
        });
    } catch (error_) {
        res.status(400).send(error_);
    }

});

app.get("/api/products/:id", (req, res) => {
    try {
        const sql = "select * from products where id = ?"
        const params = [req.params.id]
        db.get(sql, params, (err, row) => {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({
                "message": "success",
                "data": row
            })
        });
    } catch (error_) {
        res.status(400).send(error_);
    }
});

app.get("/api/products/quantity/:quantity", (req, res) => {
    try {
        const sql = "select * from products where quantity > ?"
        const params = [req.params.quantity]
        db.get(sql, params, (err, row) => {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({
                "message": "success",
                "data": row
            })
        });
    } catch (error_) {
        res.status(400).send(error_);
    }
});

app.get("/api/products/unitPrice/:unitPrice", (req, res) => {
    try {
        const sql = "select * from products where unitPrice > ?"
        const params = [req.params.unitPrice]
        db.get(sql, params, (err, row) => {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({
                "message": "success",
                "data": row
            })
        });
    } catch (error_) {
        res.status(400).send(error_);
    }
});

app.post("/api/products/", (req, res) => {

    try {
        const { productName,
            description,
            category,
            brand,
            expiredDate,
            manufacturedDate,
            batchNumber,
            unitPrice,
            quantity,
            createdDate
        } = req.body;

        const sql = 'INSERT INTO products (productName, description, category, brand, expiredDate, manufacturedDate, batchNumber, unitPrice, quantity, createdDate) VALUES (?,?,?,?,?,?,?,?,?,?)'
        const params = [productName, description, category, brand, expiredDate, manufacturedDate, batchNumber, unitPrice, quantity, createdDate]
        db.run(sql, params, function (err) {

            if (err) {
                res.status(400).json({ "error": err.message })
                return;
            }
            res.json({
                "message": "success",
                "data": req.body,
                "id": this.lastID
                })
        });
    } catch (error_) {
        res.status(400).send(error_);
    }
});


app.put("/api/products/", (req, res) => {


    const {
        id,
        productName,
        description,
        category,
        brand,
        expiredDate,
        manufacturedDate,
        batchNumber,
        unitPrice,
        quantity,
        createdDate
    } = req.body;

    db.run(`UPDATE products set productName = ?, description = ?, category = ?, brand = ?,expiredDate=?,manufacturedDate=?,batchNumber=?,unitPrice=?,quantity=?,createdDate=? WHERE id = ?`,
        [productName, description, category, brand, expiredDate, manufacturedDate, batchNumber, unitPrice, quantity, createdDate, id],
        function (err) {
            if (err) {
                res.status(400).json({ "error": err.message })
                return;
            }
            res.status(200).json({ updated: this.changes });
        });
});


app.delete("/api/products/delete/:id", (req, res) => {
    try {
        db.run(
            'DELETE FROM products WHERE id = ?',
            req.params.id,
            function (err) {
                if (err) {
                    res.status(400).json({ "error": err.message })
                    return;
                }
                res.json({ "message": "deleted", rows: this.changes })
            });
    } catch (error_) {
        res.status(400).send(error_);
    }
});

app.delete("/api/products/deleteAll/:id", (req, res) => {
    try {
        db.run(
            'DELETE FROM products WHERE id > ?',
            req.params.id,
            function (err) {
                if (err) {
                    res.status(400).json({ "error": err.message })
                    return;
                }
                res.json({ "message": "deleted", rows: this.changes })
            });
    } catch (error_) {
        res.status(400).send(error_);
    }
});


app.get("/api/suppliers/", (req, res) => {
    try {
        const sql = "select * from suppliers"
        const params = []
        db.all(sql, params, (err, rows) => {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({
                "message": "success",
                "data": rows
            })
        });
    } catch (error_) {
        res.status(400).send(error_);
    }

});


app.post("/api/suppliers/", (req, res) => {

    try {
        const { supplierName,
            address,
            joinedDate,
            mobileNo
        } = req.body;

        const sql = 'INSERT INTO suppliers (supplierName, address, joinedDate, mobileNo) VALUES (?,?,?,?)'
        const params = [supplierName, address, joinedDate, mobileNo]
        db.run(sql, params, function (err) {

            if (err) {
                res.status(400).json({ "error": err.message })
                return;
            }
            res.json({
                "message": "success",
                "data": req.body,
                "id": this.lastID
            })
        });
    } catch (error_) {
        res.status(400).send(error_);
    }
});

app.delete("/api/suppliers/deleteAll/:id", (req, res) => {
    try {
        db.run(
            'DELETE FROM suppliers WHERE id > ?',
            req.params.id,
            function (err) {
                if (err) {
                    res.status(400).json({ "error": err.message })
                    return;
                }
                res.json({ "message": "deleted", rows: this.changes })
            });
    } catch (error_) {
        res.status(400).send(error_);
    }
});


// ==========================================
// NEW WORK: Customer Registration Endpoint
// ==========================================
app.post("/api/customer", (req, res) => {
    try {
        const { name, email, creditCard } = req.body;

        // 1. Missing fields check
        if (!name || !email || !creditCard) {
            return res.status(400).json({ "error": "Missing required fields (name, email, or creditCard)" });
        }

        // 2. Email pattern validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ "error": "Invalid email address format." });
        }

        // 3. Credit Card Validation (Strictly 12 numeric digits)
        const ccRegex = /^\d{12}$/;
        if (!ccRegex.test(creditCard)) {
            return res.status(400).json({ "error": "Credit card number must be exactly 12 digits." });
        }

        // 4. Save into customer database table
        const sql = 'INSERT INTO customer (name, email, creditCard) VALUES (?,?,?)';
        const params = [name, email, creditCard];
        
        db.run(sql, params, function (err) {
            if (err) {
                if (err.message.includes("UNIQUE constraint failed")) {
                    return res.status(400).json({ "error": "Email is already registered." });
                }
                return res.status(400).json({ "error": err.message });
            }
            
            // Success status: 201 Created
            res.status(201).json({
                "message": "success",
                "customerId": this.lastID
            });
        });
    } catch (error_) {
        res.status(400).send(error_);
    }
});


// Root path
app.get("/", (req, res) => {
    res.json({ "message": "University of Moratuwa" })
});
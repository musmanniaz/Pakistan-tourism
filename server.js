import express from "express";
import mysql from "mysql2";
import bodyParser from "body-parser";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "pakistantourism",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

// ✅ Swagger config
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Pakistan Tourism API",
      version: "1.0.0",
      description: "API documentation for Pakistan Tourism project",
    },
    servers: [{ url: "http://localhost:3000" }],
  },
  apis: ["./server.js"], // This file
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

/**
 * ============================
 *        NAVBAR MENU API
 * ============================
 */
/**
 * @swagger
 * /navbar:
 *   get:
 *     summary: Get navbar menu items
 *     responses:
 *       200:
 *         description: List of navbar items
 *   post:
 *     summary: Add a navbar menu item
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Navbar item added
 */
app.get("/navbar", (req, res) => {
  const sql = "SELECT * FROM navbar";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post("/navbar", (req, res) => {
  const { name } = req.body;
  const sql = "INSERT INTO navbar (name) VALUES (?)";
  db.query(sql, [name], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Navbar item added", id: result.insertId });
  });
});

/**
 * ============================
 *        USERS API
 * ============================
 */
/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: List of users
 *   post:
 *     summary: Add a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created
 */
app.get("/users", (req, res) => {
  db.query("SELECT * FROM user", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;
  const sql = "INSERT INTO user (name, email) VALUES (?, ?)";
  db.query(sql, [name, email], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "User created", id: result.insertId });
  });
});

/**
 * ============================
 *    DESTINATIONS API
 * ============================
 */
/**
 * @swagger
 * /destinations:
 *   get:
 *     summary: Get all destinations
 *     responses:
 *       200:
 *         description: List of destinations
 *   post:
 *     summary: Add a new destination
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               image:
 *                 type: string
 *     responses:
 *       201:
 *         description: Destination created
 */
app.get("/destinations", (req, res) => {
  db.query("SELECT * FROM destination", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post("/destinations", (req, res) => {
  const { name, description, image } = req.body;
  const sql =
    "INSERT INTO destination (name, description, image) VALUES (?, ?, ?)";
  db.query(sql, [name, description, image], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res
      .status(201)
      .json({ message: "Destination created", id: result.insertId });
  });
});

/**
 * ============================
 *        BOOKINGS API
 * ============================
 */
/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Get all bookings
 *     responses:
 *       200:
 *         description: List of bookings
 *   post:
 *     summary: Create a new booking
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: integer
 *               booking_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Booking created
 */
app.get("/bookings", (req, res) => {
  db.query("SELECT * FROM booking", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post("/bookings", (req, res) => {
  const { user_id, booking_date } = req.body;
  const sql =
    "INSERT INTO booking (user_id, booking_date, created_at) VALUES (?, ?, NOW())";
  db.query(sql, [user_id, booking_date], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Booking created", id: result.insertId });
  });
});

/**
 * ============================
 *        REVIEWS API
 * ============================
 */
/**
 * @swagger
 * /reviews:
 *   get:
 *     summary: Get all reviews
 *     responses:
 *       200:
 *         description: List of reviews
 *   post:
 *     summary: Add a new review
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: integer
 *               destination_id:
 *                 type: integer
 *               rating:
 *                 type: number
 *               comment:
 *                 type: string
 *     responses:
 *       201:
 *         description: Review added
 */
app.get("/reviews", (req, res) => {
  db.query("SELECT * FROM reviews", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post("/reviews", (req, res) => {
  const { user_id, destination_id, rating, comment } = req.body;
  const sql =
    "INSERT INTO reviews (user_id, destination_id, rating, comment) VALUES (?, ?, ?, ?)";
  db.query(sql, [user_id, destination_id, rating, comment], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Review added", id: result.insertId });
  });
});

/**
 * ============================
 *        FLIGHTS API
 * ============================
 */
/**
 * @swagger
 * /flights:
 *   get:
 *     summary: Get all flights
 *     responses:
 *       200:
 *         description: List of flights
 *   post:
 *     summary: Add a new flight
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               air_line:
 *                 type: string
 *               from_city:
 *                 type: string
 *               to_city:
 *                 type: string
 *               departure_time:
 *                 type: string
 *                 format: date-time
 *               arrival_time:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Flight created
 */
app.get("/flights", (req, res) => {
  db.query("SELECT * FROM flights", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post("/flights", (req, res) => {
  const { air_line, from_city, to_city, departure_time, arrival_time } =
    req.body;
  const sql =
    "INSERT INTO flights (air_line, from_city, to_city, departure_time, arrival_time, created_at) VALUES (?, ?, ?, ?, ?, NOW())";
  db.query(
    sql,
    [air_line, from_city, to_city, departure_time, arrival_time],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ message: "Flight created", id: result.insertId });
    }
  );
});

/**
 * ============================
 *        HOTELS API
 * ============================
 */
/**
 * @swagger
 * /hotels:
 *   get:
 *     summary: Get all hotels
 *     responses:
 *       200:
 *         description: List of hotels
 *   post:
 *     summary: Add a new hotel
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               city:
 *                 type: string
 *               price:
 *                 type: number
 *               rooms:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Hotel created
 */
app.get("/hotels", (req, res) => {
  db.query("SELECT * FROM hotels", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post("/hotels", (req, res) => {
  const { name, city, price, rooms } = req.body;
  const sql =
    "INSERT INTO hotels (name, city, price, rooms, created_id) VALUES (?, ?, ?, ?, 1)";
  db.query(sql, [name, city, price, rooms], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Hotel created", id: result.insertId });
  });
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📘 Swagger Docs at http://localhost:${PORT}/api-docs`);
});

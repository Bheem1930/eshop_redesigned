const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

const client = new MongoClient("mongodb://127.0.0.1:27017");
let db;

async function start() {
  await client.connect();
  db = client.db("ecommerce_db");
  console.log("MongoDB Connected");
}
start();

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const admin = await db.collection("admins").findOne({ email, password });
  if (admin) {
    return res.json({ success: true, role: "admin" });
  }

  const customer = await db.collection("customers").findOne({ email, password });
  if (customer) {
    return res.json({ success: true, role: "customer", email });
  }

  res.json({ success: false, message: "Invalid credentials" });
});

app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({ success: false, message: "All fields required" });
  }

  const exist = await db.collection("customers").findOne({ email });
  if (exist) {
    return res.json({ success: false, message: "Email already exists" });
  }

  await db.collection("customers").insertOne({ name, email, password });
  res.json({ success: true });
});


app.post("/admin/add-product", async (req, res) => {
  const { name, price, image } = req.body;

  if (!name || !price || !image) {
    return res.json({ success: false, message: "All fields required" });
  }

  await db.collection("products").insertOne({
    name,
    price: Number(price),
    image
  });

  res.json({ success: true });
});

app.get("/products", async (req, res) => {
  const products = await db.collection("products").find().toArray();
  res.json(products);
});

app.post("/cart/add", async (req, res) => {
  const { email, product } = req.body;

  if (!email || !product) {
    return res.json({ success: false });
  }

  await db.collection("cart").insertOne({
    email,
    product
  });

  res.json({ success: true });
});

app.get("/cart/:email", async (req, res) => {
  const items = await db
    .collection("cart")
    .find({ email: req.params.email })
    .toArray();

  res.json(items);
});

app.post("/order", async (req, res) => {
  const { email, items, total } = req.body;

  if (!email || !items || !total) {
    return res.json({ success: false });
  }

  await db.collection("orders").insertOne({
    email,
    items,
    total,
    date: new Date()
  });

  await db.collection("cart").deleteMany({ email });

  res.json({ success: true });
});

app.get("/orders/:email", async (req, res) => {
  const orders = await db
    .collection("orders")
    .find({ email: req.params.email })
    .toArray();

  res.json(orders);
});

app.get("/admin/orders", async (req, res) => {
  const orders = await db.collection("orders").find().toArray();
  res.json(orders);
});

app.get("/admin/stats", async (req, res) => {
  const totalProducts = await db.collection("products").countDocuments();
  const totalOrders = await db.collection("orders").countDocuments();
  const totalCustomers = await db.collection("customers").countDocuments();

  const orders = await db.collection("orders").find().toArray();
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  res.json({ totalProducts, totalOrders, totalCustomers, totalRevenue });
});

const { ObjectId } = require("mongodb");

app.delete("/admin/product/:id", async (req, res) => {
  await db.collection("products").deleteOne({
    _id: new ObjectId(req.params.id)
  });

  res.json({ success: true });
});


app.listen(5000, () => console.log("Server running on 5000"));

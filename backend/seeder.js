import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import User from "./models/User.js";
import products from "./data/products.js";

dotenv.config();
await connectDB();

// Create default admin if not exists
const ensureAdmin = async () => {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: "Admin",
      email: adminEmail,
      password: process.env.ADMIN_PASSWORD || "admin123",
      role: "admin"
    });
    console.log("Admin user created:", adminEmail, "(password:", process.env.ADMIN_PASSWORD || "admin123", ")");
  } else {
    console.log("Admin user exists:", adminEmail);
  }
};

const importData = async () => {
  await ensureAdmin();
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log("Sample products inserted");
  process.exit();
};

importData();
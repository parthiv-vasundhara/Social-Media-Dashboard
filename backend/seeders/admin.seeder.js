require("dotenv").config();
const { connectToDb } = require("../configs/db");
const AdminModel = require("../models/admin.model");
const { hashedPassword } = require("../utils/password");

const adminSeeder = async () => {
  try {
    await connectToDb();

    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      return;
    }

    const admin = await AdminModel.findOne({ email: ADMIN_EMAIL });
    if (!admin) {
      await AdminModel.create({
        email: ADMIN_EMAIL,
        password: await hashedPassword(ADMIN_PASSWORD),
      });
      console.log("✅ Admin account created successfully");
      process.exit(0);
    } else {
      console.log("✅ Admin account already exists");
      process.exit(0);
    }
  } catch (error) {
    console.log("❌ ~ error:", error);
    process.exit(1);
  }
};
adminSeeder();

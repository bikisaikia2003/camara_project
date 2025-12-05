const mongoose = require("mongoose");
const Phone = require("./models/phoneModel");
require("dotenv").config();

async function seedData() {
  try {
    await mongoose.connect(process.env.ATLAS_URL);
    console.log("✅ Connected to MongoDB Atlas");

    // sample phone data
    const phones = [
      {
        phoneNumber: "9876543210",
        imei: "356789123456789",
        imeisv: "01",
        brand: "Samsung",
        model: "Galaxy S21"
      },
      {
        phoneNumber: "9998887777",
        imei: "357111222333444",
        imeisv: "02",
        brand: "Apple",
        model: "iPhone 13"
      },
      {
        phoneNumber: "9123456789",
        imei: "355667788990011",
        imeisv: "01",
        brand: "OnePlus",
        model: "Nord 2"
      }
    ];

    await Phone.insertMany(phones);
    console.log("✅ Sample data inserted successfully!");
  } catch (error) {
    console.error("❌ Error inserting data:", error);
  } finally {
    mongoose.connection.close();
  }
}

seedData();

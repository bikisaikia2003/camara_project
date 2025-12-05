const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const { default: mongoose } = require("mongoose");

dotenv.config();
const app = express();

const DB_URL = process.env.ATLAS_URL;
mongoose
  .connect(DB_URL)
  .then(() => console.log("connected to Moongodb atlas"))
  .catch((error) => console.error("Error connecting to MongoDB:", error));

app.use(express.json());
// app.use(cors({
//   origin: [
//     "http://localhost:5173",
//     "https://ping-auth.vercel.app"
//   ],
//   credentials: true,
// }));
// app.options("*", cors());
app.use(cors());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("Mock backend running successfully!");
});

const deviceRoutes = require("./routes/deviceRoutes");
//const { default: mongoose } = require("mongoose");
app.use("/device-identifier", deviceRoutes);

app.use((req, res) => res.status(404).json({ error: "Endpoint not found" }));
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// ldj8z19nQElSgHzt

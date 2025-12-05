const crypto = require("crypto");
const fetch = require("node-fetch");
const Phone = require("../models/phoneModel"); // use mongoose model

// ✅ Retrieve IMEI and IMEISV by phone number
exports.retrieveIdentifier = async (req, res) => {
  try {
    const phone = req.body.device.phoneNumber;
    const record = await Phone.findOne({ phoneNumber: phone });


    if (!record) {
      return res.status(404).json({ error: "No data found for this phone number" });
    }

    res.json({ imei: record.imei, imeisv: record.imeisv });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database error" });
  }
};

// ✅ Retrieve brand & model by phone number
exports.retrieveType = async (req, res) => {
  try {
    const phone = req.body.device.phoneNumber;
    const record = await Phone.findOne({ phoneNumber: phone });

    if (!record) {
      return res.status(404).json({ error: "No data found for this phone number" });
    }

    res.json({ brand: record.brand, model: record.model });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database error" });
  }
};

// ✅ Retrieve PPID (hash of phone)
exports.retrievePpid = (req, res) => {
  const phone = req.body.device.phoneNumber || "unknown";
  const hash = crypto.createHash("sha256").update(phone).digest("hex").substring(0, 16);
  res.json({ ppid: hash });
};

// ✅ Retrieve token from Ping
exports.getToken = async (req, res) => {
  try {
    const params = new URLSearchParams({
      grant_type: "client_credentials",
      client_id: process.env.PING_CLIENT_ID,
      client_secret: process.env.PING_CLIENT_SECRET,
      scope: process.env.PING_SCOPE,
    });

    const response = await fetch(process.env.PING_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Token fetch error:", errorData);
      return res.status(response.status).json({ error: "Failed to fetch token" });
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error("Fetch exception:", error.message);
    res.status(500).json({ error: "Internal server error while fetching token" });
  }
};

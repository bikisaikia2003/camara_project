const express = require("express");
const router = express.Router();
const {
  retrieveIdentifier,
  retrieveType,
  retrievePpid,
  getToken
} = require("../controllers/deviceController");
const validateRequest = require("../middleware/validateRequest");

router.post("/retrieve-identifier", validateRequest, retrieveIdentifier);
router.post("/retrieve-type", validateRequest, retrieveType);
router.post("/retrieve-ppid", validateRequest, retrievePpid);
router.get("/get-token", getToken);

module.exports = router;


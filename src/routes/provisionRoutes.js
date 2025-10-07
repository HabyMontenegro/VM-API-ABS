const express = require("express");
const router = express.Router();
const controller = require("../controllers/provisionController");
const validateProvisionInput = require("../middleware/validator");

router.post("/provision", validateProvisionInput, controller.provisionResources);

module.exports = router;

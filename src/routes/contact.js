const router = require("express").Router();
const cc = require("../controllers/contactController");
router.post("/", cc.sendMessage);
module.exports = router;

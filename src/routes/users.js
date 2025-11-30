const router = require("express").Router();
const uc = require("../controllers/userController");
const { authMiddleware, adminOnly } = require("../middleware/auth");

router.get("/me", authMiddleware, uc.getUser);
router.get("/", authMiddleware, adminOnly, uc.getAllUsers);
router.delete("/:id", authMiddleware, adminOnly, uc.deleteUser);

module.exports = router;

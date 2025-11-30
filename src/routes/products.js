const router = require("express").Router();
const pc = require("../controllers/productController");
const { authMiddleware, adminOnly } = require("../middleware/auth");

router.get("/", pc.getProducts);
router.get("/:id", pc.getProductById);
router.post("/", authMiddleware, adminOnly, pc.createProduct);
router.put("/:id", authMiddleware, adminOnly, pc.updateProduct);
router.delete("/:id", authMiddleware, adminOnly, pc.deleteProduct);

module.exports = router;

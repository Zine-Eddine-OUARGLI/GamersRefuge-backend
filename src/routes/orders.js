const router = require("express").Router();
const oc = require("../controllers/orderController");
const { authMiddleware, adminOnly } = require("../middleware/auth");

router.post("/", authMiddleware, oc.createOrder);
router.get("/my", authMiddleware, oc.getOrdersForUser);
router.get("/", authMiddleware, adminOnly, oc.getAllOrders);
router.put("/:id/status", authMiddleware, adminOnly, oc.updateOrderStatus);

module.exports = router;

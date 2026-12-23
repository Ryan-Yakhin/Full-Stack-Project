const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/parentController");

router.use(auth);

router.get("/", controller.getParents);
router.get("/:id", controller.getParentById);
router.post("/", controller.createParent);
router.put("/:id", controller.updateParent);
router.delete("/:id", controller.deleteParent);

module.exports = router;

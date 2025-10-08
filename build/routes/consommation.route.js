"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const consommation_controller_1 = require("../controller/consommation.controller");
const router = (0, express_1.Router)();
router.get("/", auth_1.authenticateToken, consommation_controller_1.getAllconsommation);
router.post("/", auth_1.authenticateToken, consommation_controller_1.AddConsommation);
router.get("/:id", auth_1.authenticateToken, consommation_controller_1.getConsoId);
router.delete("/:id", auth_1.authenticateToken, consommation_controller_1.deleteConso);
router.put("/:id", auth_1.authenticateToken, consommation_controller_1.updateConsommation);
exports.default = router;
//# sourceMappingURL=consommation.route.js.map
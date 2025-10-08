"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const decompteur_controller_1 = require("../controller/decompteur.controller");
const router = (0, express_1.Router)();
router.get("/", auth_1.authenticateToken, decompteur_controller_1.getAllDecompteurs);
router.post("/", auth_1.authenticateToken, decompteur_controller_1.AddDecompteur);
router.put("/:id", auth_1.authenticateToken, decompteur_controller_1.updateDecompteur);
router.delete("/:id", auth_1.authenticateToken, decompteur_controller_1.deleteDecompteur);
router.get("/:id", auth_1.authenticateToken, decompteur_controller_1.getDecompteurById);
exports.default = router;
//# sourceMappingURL=decompteur.route.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const compteur_controller_1 = require("../controller/compteur.controller");
const router = (0, express_1.Router)();
router.get("/", auth_1.authenticateToken, compteur_controller_1.getAllCompteurs);
router.get("/:id", auth_1.authenticateToken, compteur_controller_1.getCompteurId);
router.post("/", auth_1.authenticateToken, compteur_controller_1.AddCompteur);
router.put("/:id", auth_1.authenticateToken, compteur_controller_1.updateCompteur);
router.delete("/:id", auth_1.authenticateToken, compteur_controller_1.deleteCompteur);
exports.default = router;
//# sourceMappingURL=compteur.route.js.map
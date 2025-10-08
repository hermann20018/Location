"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const locataire_controller_1 = require("../controller/locataire.controller");
const router = (0, express_1.Router)();
router.get("/", auth_1.authenticateToken, locataire_controller_1.getAllLocataires);
router.post("/", auth_1.authenticateToken, locataire_controller_1.AddLocataire);
router.put("/:id", auth_1.authenticateToken, locataire_controller_1.updateLocataire);
router.get("/:id", auth_1.authenticateToken, locataire_controller_1.getLocataireId);
router.delete("/:id", auth_1.authenticateToken, locataire_controller_1.deleteLocataire);
router.post("/:id/decompteurs", auth_1.authenticateToken, locataire_controller_1.AddLocataireById);
exports.default = router;
//# sourceMappingURL=locataire.routes.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const facture_controller_1 = require("../controller/facture.controller");
const router = (0, express_1.Router)();
router.get("/", auth_1.authenticateToken, facture_controller_1.getAllFactures);
router.post("/", auth_1.authenticateToken, facture_controller_1.AddFactures);
router.put("/:id", auth_1.authenticateToken, facture_controller_1.updateFacture);
router.get("/:id", auth_1.authenticateToken, facture_controller_1.getFactureById);
router.delete("/:id", auth_1.authenticateToken, facture_controller_1.deleteFacture);
router.get("/:id/repartition", auth_1.authenticateToken, facture_controller_1.getRepartitionFacture);
router.get("/:id/decompteurs", auth_1.authenticateToken, facture_controller_1.getDecompteursByFacture);
exports.default = router;
//# sourceMappingURL=facture.route.js.map
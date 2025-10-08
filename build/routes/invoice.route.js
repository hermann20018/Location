"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const invoice_controller_1 = require("../controller/invoice.controller");
const router = (0, express_1.Router)();
router.get("/factures/:id/pdf", auth_1.authenticateToken, invoice_controller_1.getFacturePdf);
exports.default = router;
//# sourceMappingURL=invoice.route.js.map
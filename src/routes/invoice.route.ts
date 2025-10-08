import {Router} from "express";
import { authenticateToken } from "../middleware/auth";
import { getFacturePdf } from "../controller/invoice.controller";

const router= Router();

router.get("/factures/:id/pdf", authenticateToken, getFacturePdf)


export default router;
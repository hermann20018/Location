import {Router} from "express";
import { authenticateToken } from "../middleware/auth";
import { AddConsommation, deleteConso, getAllconsommation, getConsoId, updateConsommation } from "../controller/consommation.controller";

const router= Router();
router.get("/",authenticateToken, getAllconsommation);
router.post("/",authenticateToken, AddConsommation);
router.get("/:id",authenticateToken, getConsoId);
router.delete("/:id",authenticateToken, deleteConso);
router.put("/:id",authenticateToken, updateConsommation);
 export default router;

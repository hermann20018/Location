import {Router} from "express";
import { authenticateToken } from "../middleware/auth";

import { getAllFactures, AddFactures, updateFacture, getFactureById, getRepartitionFacture, deleteFacture, getDecompteursByFacture} from "../controller/facture.controller";


const router= Router();

router.get("/",authenticateToken, getAllFactures);
router.post("/",authenticateToken, AddFactures);
router.put("/:id",authenticateToken, updateFacture);
router.get("/:id",authenticateToken, getFactureById);
router.delete("/:id",authenticateToken, deleteFacture);
router.get("/:id/repartition",authenticateToken, getRepartitionFacture);
router.get("/:id/decompteurs",authenticateToken, getDecompteursByFacture)

export default router;
import {Router} from "express";
import { authenticateToken } from "../middleware/auth";
import { AddCompteur, getAllCompteurs, updateCompteur, getCompteurId, deleteCompteur } from "../controller/compteur.controller";


const router= Router();
router.get("/", authenticateToken,getAllCompteurs);
router.get("/:id",authenticateToken, getCompteurId);
router.post("/",authenticateToken, AddCompteur);
router.put("/:id",authenticateToken, updateCompteur);
router.delete("/:id",authenticateToken, deleteCompteur);

export default router;
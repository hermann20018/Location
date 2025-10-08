import {Router} from "express";
import { authenticateToken } from "../middleware/auth";

import { getAllLocataires, AddLocataire, updateLocataire, getLocataireId, deleteLocataire, AddLocataireById } from "../controller/locataire.controller";
const router= Router();
router.get("/",authenticateToken, getAllLocataires);
router.post("/",authenticateToken, AddLocataire);
router.put("/:id",authenticateToken, updateLocataire);
router.get("/:id",authenticateToken, getLocataireId);
router.delete("/:id",authenticateToken, deleteLocataire);
router.post("/:id/decompteurs",authenticateToken, AddLocataireById);
export default router;

import {Router} from "express";
import { authenticateToken } from "../middleware/auth";
import { getAllDecompteurs, AddDecompteur, updateDecompteur, getDecompteurById, deleteDecompteur } from "../controller/decompteur.controller";


const router= Router();
router.get("/",authenticateToken, getAllDecompteurs);
router.post("/",authenticateToken, AddDecompteur);
router.put("/:id",authenticateToken, updateDecompteur);
router.delete("/:id",authenticateToken, deleteDecompteur);
router.get("/:id",authenticateToken, getDecompteurById);


 export default router;

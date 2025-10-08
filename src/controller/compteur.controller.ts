import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { CompteurPrincipal } from "../entity/CompteurPrincipal";
import { User } from "../entity/User";
import jwt from "jsonwebtoken";


const compteurRepository= AppDataSource.getRepository(CompteurPrincipal);
const userRepository= AppDataSource.getRepository(User);


export const getAllCompteurs= async (req: Request & {user?: any}, res: Response) => {
    try{
        // if(!req.user) return res.status(401).json({message: "Non autorisé"});
        const compteurs= await compteurRepository.find({ 
            where: {user: {id: req.user!.id}},
            relations: {   factures: true
    }});
    res.json(compteurs);
}catch(err: any) {
  res.status(500).json({ message: "Erreur serveur", error: err.message });
  }

};

export const AddCompteur= async (req: Request & {user?: any}, res: Response) => {
   try{ 
    const { numCompteur }= req.body;
    const compteur= compteurRepository.create({numCompteur, user: {id: req.user!.id }});
    await compteurRepository.save(compteur);
    res.status(201).json(compteur)
 } catch(err: any){
    res.status(500).json({ message: "Erreur serveur", error: err.message });
 }
};

export const updateCompteur= async(req: Request & {user?: any}, res: Response) =>{
    try {

        const {id}= req.params;
        const {numCompteur}= req.body;
        const compteur= await compteurRepository.findOne({ 
           where: { id: Number(id), user: {id: req.user!.id }}});
        if(!compteur){
            return res.status(404).json({message: "Aucun Compteur trouvé"});
        }

        compteur.numCompteur= numCompteur ?? compteur.numCompteur;
        await compteurRepository.save(compteur);
        return res.json(compteur);
    }catch(error) {
        console.error(error);
        return res.status(500).json({message: "Erreur Serveur "});
    }
};

export const getCompteurId= async(req: Request & {user?: any}, res: Response) =>{
    try{
        const id= Number(req.params.id);
        const compteur= await compteurRepository.findOne({
            where: {id, user: {id: req.user!.id}}, 
        });
        if(!compteur){
            return res.status(404).json({message: "Compteur non trouvé"});
        }
        res.json(compteur);
    } catch(error) {
        console.error("Erreur serveur", error);
        res.status(500).json({message: "Erreur serveur "})
    }
};

export const deleteCompteur= async (req: Request & {user?: any}, res: Response) =>{
    const {id}= req.params;
     // On vérifie que le compteur appartient à l'utilisateur connecté
  const compteur = await compteurRepository.findOne({
    where: { id: parseInt(id), user: { id: req.user!.id } },
  });
  if (!compteur) {
    return res.status(404).json({ message: "Compteur non trouvé pour cet utilisateur" });
  }
  await compteurRepository.softDelete({ id: compteur.id });
    res.json({message: "Compteur supprimé avec succès"})
}

import {Request, Response} from "express";
import { AppDataSource } from "../data-source";
import { Decompteur } from "../entity/Decompteur";
import { IsNull } from "typeorm";
import { CompteurPrincipal } from "../entity/CompteurPrincipal";
import { Locataire } from "../entity/Locataire";

const decompteurRepository= AppDataSource.getRepository(Decompteur);

export const getAllDecompteurs= async(req: Request, res: Response) => {
    const decompteurs= await decompteurRepository.find({
        where: {deletedAt: IsNull() },
        relations: ["compteur", "locataire"]
    });
    res.json(decompteurs);
}

export const AddDecompteur= async(req: Request, res: Response)  =>{
    const {numDecompteur, compteurId, locataireId}= req.body;
    const decompteur= decompteurRepository.create({numDecompteur, compteur: {id: compteurId }, locataire: {id: locataireId}});
    await decompteurRepository.save(decompteur)
    res.status(201).json(decompteur);
};

export const updateDecompteur= async (req: Request, res: Response)  =>{
    try{
        const {id}= req.params;
        const {numDecompteur, compteurId, locataireId} = req.body;

        const decompteur= await decompteurRepository.findOneBy({id: Number(id)});
        if(!decompteur){
            return res.status(404).json({message: "Décompteur non trouvé"});
        }
        decompteur.numDecompteur= numDecompteur ?? decompteur.numDecompteur;
         
        if(compteurId) {
            decompteur.compteur= { id: compteurId} as CompteurPrincipal;
        }

        if(locataireId) {
            decompteur.locataire= { id: locataireId} as Locataire;
        }

        await decompteurRepository.save(decompteur);
        return res.json(decompteur);
    }catch (error) {
        console.error(error);
        return res.status(500).json({message: "Erreur Serveur"});
    }
};


export const getDecompteurById= async (req: Request, res: Response) =>{
    try{
        const id= Number(req.params.id);
        const decompteur= await decompteurRepository.findOne({
            where: {id},
            relations: ["compteur", "locataire"]

        });
        if(!decompteur) {
            return res.status(404).json({message: "Décompteur non trouvé"});
        }
        res.json(decompteur);
    }catch (error) {
        console.error("Erreur serveur:", error);
        res.status(500).json({message: "Erreur Serveur"});
    }
};

export const deleteDecompteur= async( req: Request, res: Response) =>{
    const {id}= req.params;
    const decompteur= await decompteurRepository.softDelete({id: parseInt(id)});

    if(decompteur.affected=== 0) {
        return res.status(404).json({message: "Décompteur non trouvé"});
    }

    res.json({message: "Décompteur supprimé avec succès"})
}
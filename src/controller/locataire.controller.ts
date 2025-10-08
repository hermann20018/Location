import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Locataire} from "../entity/Locataire";
import { IsNull } from "typeorm";
import { Decompteur } from "../entity/Decompteur";
import { CompteurPrincipal } from "../entity/CompteurPrincipal";
import { Consommation } from "../entity/Consommation";
const locataireRepository= AppDataSource.getRepository(Locataire);
const decompteurRepository= AppDataSource.getRepository(Decompteur);
const compteurRepository= AppDataSource.getRepository(CompteurPrincipal);
const consommationRepository= AppDataSource.getRepository(Consommation);


export const getAllLocataires = async (req: Request & {user?: any}, res: Response) => {
    try {
        const locataires = await locataireRepository
            .createQueryBuilder("locataire")
            .leftJoinAndSelect("locataire.decompteurs", "decompteur")
            .leftJoinAndSelect("decompteur.compteur", "compteur")
            .where("compteur.userId = :userId", { userId: req.user!.id })
            .andWhere("locataire.deletedAt IS NULL")
            .getMany();

        res.json(locataires);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erreur Serveur " });
    }
};


export const AddLocataire= async (req: Request & {user?: any}, res: Response) => {
    try{
    const { nom, prenom, contact, compteurId, numDecompteur}= req.body;
    // Vérifier que le compteur appartient à l'utilisateur
        const compteur = await compteurRepository.findOne({
            where: { id: Number(compteurId), user: { id: req.user!.id } }
        });
        if (!compteur) {
            return res.status(403).json({ message: "Vous ne pouvez pas ajouter un locataire à ce compteur" });
        }
    const locataire= locataireRepository.create({nom, prenom, contact});
    await locataireRepository.save(locataire);
    res.status(201).json(locataire);

    const decompteur= decompteurRepository.create({numDecompteur, compteur, locataire});
    await decompteurRepository.save(decompteur);
    res.json({locataire, decompteur});

    }catch(error) {
        console.error(error);
        return res.status(500).json({message: "Erreur Serveur "});
    }
};

export const AddLocataireById= async(req: Request & {user?: any}, res: Response) =>{
    try{
        
        const id= Number(req.params.id);
        const {numDecompteur, compteurId}= req.body;
        const locataire = await locataireRepository.findOneBy({id});
        if(!locataire){
            return res.status(404).json({ message: "Locataire non trouvé" });
        }

        const compteur = await compteurRepository.findOne({
            where: { id: compteurId, user: { id: req.user!.id } }
        });
        if(!compteur){
            return res.status(404).json({ message: "Compteur non trouvé" });
        }
        const decompteur= decompteurRepository.create({numDecompteur, compteur, locataire});
        await decompteurRepository.save(decompteur)
        res.status(201).json(decompteur);
            
        }catch(error){
            console.error(error);
            return res.status(500).json({ message: "Erreur serveur" });

        }
}
export const updateLocataire= async(req: Request & {user?: any}, res: Response) =>{
    try {
        const {id}= req.params;
        const {nom, prenom, contact, decompteurs}= req.body;

        const locataire= await locataireRepository.findOne({
            where: {id: Number(id)},
            relations: ["decompteurs", "decompteurs.compteur", "decompteurs.compteur.user"],
        });
         if(!locataire || !locataire.decompteurs.some(d => d.compteur.user.id === req.user!.id)){
            return res.status(404).json({message: "Aucun Locataire trouvé pour cet utilisateur"});
        }

        locataire.nom= nom?? locataire.nom;
        locataire.prenom= prenom ?? locataire.prenom;
        locataire.contact= contact ?? locataire.contact;
        if(Array.isArray(decompteurs)){
            for(const d of decompteurs){
                if(d.id){
                    const deco= locataire.decompteurs.find(dc=> dc.id=== d.id  && dc.compteur.user.id === req.user!.id);
                    if(deco) deco.numDecompteur= d.numDecompteur;
                }
            }
        }

        await locataireRepository.save(locataire);
        return res.json(locataire);
    }catch(error) {
        console.error(error);
        return res.status(500).json({message: "Erreur Serveur "});
    }
};

export const getLocataireId= async(req: Request & {user?: any}, res: Response) =>{
    try{
        const id= Number(req.params.id);
        const locataire= await locataireRepository.findOne({
            where: {id}, 
            relations:["decompteurs", "decompteurs.compteur", "decompteurs.compteur.user"]
        });
       if(!locataire || !locataire.decompteurs.some(d => d.compteur.user.id === req.user!.id)){
            return res.status(404).json({message: "Locataire non trouvé pour cet utilisateur"});
        }
        res.json(locataire);
    } catch(error) {
        console.error("Erreur serveur", error);
        res.status(500).json({message: "Erreur serveur "})
    }
};

export const deleteLocataire= async (req: Request & {user?: any}, res: Response) =>{
    const {id}= req.params;
      const locataire= await locataireRepository.findOne({
        where: {id: Number(id)},
        relations: ["decompteurs", "decompteurs.compteur", "decompteurs.compteur.user"]
    });

    if(!locataire || !locataire.decompteurs.some(d => d.compteur.user.id === req.user!.id)){
        return res.status(404).json({message: "Locataire non trouvé pour cet utilisateur"});
    }

    await locataireRepository.softDelete({id: parseInt(id)});
    res.json({message: "Locataire supprimé avec succès"})
    
}

// export const deleteLocataire= async (req: Request, res: Response) =>{
//     try{
//     const {id}=req.params;
//     const locataireId= parseInt(id);
//     const locataire= await locataireRepository.findOne({
//         where: {id: locataireId},
//         relations: ["decompteurs", "decompteurs.consommations"],
//     });

//     if (!locataire) {
//         return res.status(404).json({message: "Locataire non trouvé"});
//     }
//     Soft-delete toute les consommations du locataire
//     for(const decompteur of locataire.decompteurs) {
//         await consommationRepository.softDelete({decompteur: {id: decompteur.id}})
//     }
//     soft-delete toute tous les decompteurs
//     await decompteurRepository.softDelete({locataire: {id: locataireId}});

//     await locataireRepository.softDelete(locataireId);
//     res.json({message: "Locataire supprimé avec succès"})
// }catch (error) {
//         console.error(error);
//         res.status(500).json({ message: "Erreur serveur" });
//     }
// };

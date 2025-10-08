import {Request, Response} from "express";
import { AppDataSource } from "../data-source";
import { Consommation } from "../entity/Consommation";
import { Facture } from "../entity/Facture";
import { Decompteur } from "../entity/Decompteur";
import { In } from "typeorm";
const consommationRepository= AppDataSource.getRepository(Consommation);
const factureRepository= AppDataSource.getRepository(Facture);
const decompteurRepository= AppDataSource.getRepository(Decompteur);


export const getAllconsommation = async (req: Request & {user?: any}, res: Response) => {
    try {
        const consommations: Consommation[] = await consommationRepository
            .createQueryBuilder("consommation")
            .leftJoinAndSelect("consommation.decompteur", "decompteur")
            .leftJoinAndSelect("decompteur.locataire", "locataire")
            .leftJoinAndSelect("consommation.facture", "facture")
            .leftJoinAndSelect("facture.compteur", "compteur")
            .where("compteur.userId= :userId", {userId: req.user!.id})
            // .andWhere("consommation.deletedAt IS NULL")
            .getMany();

        console.log('consommations:', JSON.stringify(consommations, null, 2)); // Débogage détaillé
        const consommationsWithDeletedFlag = consommations.map(c => ({
            ...c,
            locataireNom: c.decompteur.locataire
                ? (c.decompteur.locataire.deletedAt 
                    ? `${c.decompteur.locataire.nom} (Supprimé)` 
                    : `${c.decompteur.locataire.nom} ${c.decompteur.locataire.prenom}`)
                : "Locataire supprimé"
        }));

        res.json(consommationsWithDeletedFlag);
        // Si les locataires sont déjà chargés correctement, pas besoin de la seconde requête
        // res.json(consommations);
    } catch (error: any) {
        console.error('Erreur dans getAllconsommation:', error);
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};
export const AddConsommation= async(req: Request  & {user?: any}, res: Response) => {
    
    const { index, nouveauIndex, decompteurId, factureId}= req.body;
    const decompteur= await decompteurRepository.findOne({
          where: { id: decompteurId, compteur: { user: { id: req.user!.id } } }
    });
     if (!decompteur) return res.status(403).json({ message: "Accès refusé à ce décompteur" });
    const consommation= consommationRepository.create({index, nouveauIndex, decompteur:{id: decompteurId}, facture: { id: factureId}});
    await consommationRepository.save(consommation)
    res.status(201).json(consommation);
}

export const updateConsommation= async(req: Request & {user?: any}, res: Response) =>{
    try {
        const {id}= req.params;
        const {index, nouveauIndex, factureId}= req.body;
       const consommation = await consommationRepository
        .createQueryBuilder("consommation")
        .leftJoinAndSelect("consommation.facture", "facture")
        .leftJoin("facture.compteur", "compteur")
        .where("consommation.id = :id", { id: Number(id) })
        .andWhere("compteur.userId = :userId", { userId: req.user!.id })
        .getOne();

        if(!consommation){
            return res.status(404).json({message: "Aucune consommation trouvée"});
        }

        consommation.index= index ?? consommation.index;
        consommation.nouveauIndex= nouveauIndex ?? consommation.nouveauIndex;

        if (factureId){
            const facture= await factureRepository.findOneBy({id: Number(factureId)});
            if(facture) consommation.facture= facture;
        }
        await consommationRepository.save(consommation);
        return res.json(consommation);
    }catch(error) {
        console.error(error);
        return res.status(500).json({message: "Erreur Serveur "});
    }
};

export const getConsoId= async(req: Request  & {user?: any}, res: Response) =>{
    try{
        const id= Number(req.params.id);
        const consommation = await consommationRepository
            .createQueryBuilder("consommation")
            .leftJoinAndSelect("consommation.facture", "facture")
            .leftJoin("facture.compteur", "compteur")
            .where("consommation.id = :id", { id })
            .andWhere("compteur.userId = :userId", { userId: req.user!.id })
            .getOne();
        if(!consommation){
            return res.status(404).json({message: "Consommation non trouvé"});
        }
        res.json(consommation);
    } catch(error) {
        console.error("Erreur serveur", error);
        res.status(500).json({message: "Erreur serveur "})
    }
};

export const deleteConso= async (req: Request  & {user?: any}, res: Response) =>{
    try{
    const id = Number(req.params.id);
     // Vérifie que la consommation appartient à un compteur de l'utilisateur
      const consommation = await consommationRepository
      .createQueryBuilder("consommation")
      .leftJoin("consommation.facture", "facture")
      .leftJoin("facture.compteur", "compteur")
      .where("consommation.id = :id", { id })
      .andWhere("compteur.userId = :userId", { userId: req.user!.id })
      .getOne();

    if (!consommation) {
      return res.status(404).json({ message: "Consommation non trouvée ou accès refusé" });
    }

    await consommationRepository.softDelete(consommation.id);
    res.json({ message: "Consommation supprimée avec succès" });

}catch(error: any){
    console.error(error);
    res.status(500).json({ message: "Erreur Serveur", error: error.message });
}
}
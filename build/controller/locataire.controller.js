"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteLocataire = exports.getLocataireId = exports.updateLocataire = exports.AddLocataireById = exports.AddLocataire = exports.getAllLocataires = void 0;
const data_source_1 = require("../data-source");
const Locataire_1 = require("../entity/Locataire");
const Decompteur_1 = require("../entity/Decompteur");
const CompteurPrincipal_1 = require("../entity/CompteurPrincipal");
const Consommation_1 = require("../entity/Consommation");
const locataireRepository = data_source_1.AppDataSource.getRepository(Locataire_1.Locataire);
const decompteurRepository = data_source_1.AppDataSource.getRepository(Decompteur_1.Decompteur);
const compteurRepository = data_source_1.AppDataSource.getRepository(CompteurPrincipal_1.CompteurPrincipal);
const consommationRepository = data_source_1.AppDataSource.getRepository(Consommation_1.Consommation);
const getAllLocataires = async (req, res) => {
    try {
        const locataires = await locataireRepository
            .createQueryBuilder("locataire")
            .leftJoinAndSelect("locataire.decompteurs", "decompteur")
            .leftJoinAndSelect("decompteur.compteur", "compteur")
            .where("compteur.userId = :userId", { userId: req.user.id })
            .andWhere("locataire.deletedAt IS NULL")
            .getMany();
        res.json(locataires);
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erreur Serveur " });
    }
};
exports.getAllLocataires = getAllLocataires;
const AddLocataire = async (req, res) => {
    try {
        const { nom, prenom, contact, compteurId, numDecompteur } = req.body;
        // Vérifier que le compteur appartient à l'utilisateur
        const compteur = await compteurRepository.findOne({
            where: { id: Number(compteurId), user: { id: req.user.id } }
        });
        if (!compteur) {
            return res.status(403).json({ message: "Vous ne pouvez pas ajouter un locataire à ce compteur" });
        }
        const locataire = locataireRepository.create({ nom, prenom, contact });
        await locataireRepository.save(locataire);
        res.status(201).json(locataire);
        const decompteur = decompteurRepository.create({ numDecompteur, compteur, locataire });
        await decompteurRepository.save(decompteur);
        res.json({ locataire, decompteur });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erreur Serveur " });
    }
};
exports.AddLocataire = AddLocataire;
const AddLocataireById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { numDecompteur, compteurId } = req.body;
        const locataire = await locataireRepository.findOneBy({ id });
        if (!locataire) {
            return res.status(404).json({ message: "Locataire non trouvé" });
        }
        const compteur = await compteurRepository.findOne({
            where: { id: compteurId, user: { id: req.user.id } }
        });
        if (!compteur) {
            return res.status(404).json({ message: "Compteur non trouvé" });
        }
        const decompteur = decompteurRepository.create({ numDecompteur, compteur, locataire });
        await decompteurRepository.save(decompteur);
        res.status(201).json(decompteur);
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erreur serveur" });
    }
};
exports.AddLocataireById = AddLocataireById;
const updateLocataire = async (req, res) => {
    try {
        const { id } = req.params;
        const { nom, prenom, contact, decompteurs } = req.body;
        const locataire = await locataireRepository.findOne({
            where: { id: Number(id) },
            relations: ["decompteurs", "decompteurs.compteur", "decompteurs.compteur.user"],
        });
        if (!locataire || !locataire.decompteurs.some(d => d.compteur.user.id === req.user.id)) {
            return res.status(404).json({ message: "Aucun Locataire trouvé pour cet utilisateur" });
        }
        locataire.nom = nom ?? locataire.nom;
        locataire.prenom = prenom ?? locataire.prenom;
        locataire.contact = contact ?? locataire.contact;
        if (Array.isArray(decompteurs)) {
            for (const d of decompteurs) {
                if (d.id) {
                    const deco = locataire.decompteurs.find(dc => dc.id === d.id && dc.compteur.user.id === req.user.id);
                    if (deco)
                        deco.numDecompteur = d.numDecompteur;
                }
            }
        }
        await locataireRepository.save(locataire);
        return res.json(locataire);
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erreur Serveur " });
    }
};
exports.updateLocataire = updateLocataire;
const getLocataireId = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const locataire = await locataireRepository.findOne({
            where: { id },
            relations: ["decompteurs", "decompteurs.compteur", "decompteurs.compteur.user"]
        });
        if (!locataire || !locataire.decompteurs.some(d => d.compteur.user.id === req.user.id)) {
            return res.status(404).json({ message: "Locataire non trouvé pour cet utilisateur" });
        }
        res.json(locataire);
    }
    catch (error) {
        console.error("Erreur serveur", error);
        res.status(500).json({ message: "Erreur serveur " });
    }
};
exports.getLocataireId = getLocataireId;
const deleteLocataire = async (req, res) => {
    const { id } = req.params;
    const locataire = await locataireRepository.findOne({
        where: { id: Number(id) },
        relations: ["decompteurs", "decompteurs.compteur", "decompteurs.compteur.user"]
    });
    if (!locataire || !locataire.decompteurs.some(d => d.compteur.user.id === req.user.id)) {
        return res.status(404).json({ message: "Locataire non trouvé pour cet utilisateur" });
    }
    await locataireRepository.softDelete({ id: parseInt(id) });
    res.json({ message: "Locataire supprimé avec succès" });
};
exports.deleteLocataire = deleteLocataire;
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
//# sourceMappingURL=locataire.controller.js.map
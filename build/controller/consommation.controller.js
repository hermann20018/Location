"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteConso = exports.getConsoId = exports.updateConsommation = exports.AddConsommation = exports.getAllconsommation = void 0;
const data_source_1 = require("../data-source");
const Consommation_1 = require("../entity/Consommation");
const Facture_1 = require("../entity/Facture");
const Decompteur_1 = require("../entity/Decompteur");
const consommationRepository = data_source_1.AppDataSource.getRepository(Consommation_1.Consommation);
const factureRepository = data_source_1.AppDataSource.getRepository(Facture_1.Facture);
const decompteurRepository = data_source_1.AppDataSource.getRepository(Decompteur_1.Decompteur);
const getAllconsommation = async (req, res) => {
    try {
        const consommations = await consommationRepository
            .createQueryBuilder("consommation")
            .leftJoinAndSelect("consommation.decompteur", "decompteur")
            .leftJoinAndSelect("decompteur.locataire", "locataire")
            .leftJoinAndSelect("consommation.facture", "facture")
            .leftJoinAndSelect("facture.compteur", "compteur")
            .where("compteur.userId= :userId", { userId: req.user.id })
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
    }
    catch (error) {
        console.error('Erreur dans getAllconsommation:', error);
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};
exports.getAllconsommation = getAllconsommation;
const AddConsommation = async (req, res) => {
    const { index, nouveauIndex, decompteurId, factureId } = req.body;
    const decompteur = await decompteurRepository.findOne({
        where: { id: decompteurId, compteur: { user: { id: req.user.id } } }
    });
    if (!decompteur)
        return res.status(403).json({ message: "Accès refusé à ce décompteur" });
    const consommation = consommationRepository.create({ index, nouveauIndex, decompteur: { id: decompteurId }, facture: { id: factureId } });
    await consommationRepository.save(consommation);
    res.status(201).json(consommation);
};
exports.AddConsommation = AddConsommation;
const updateConsommation = async (req, res) => {
    try {
        const { id } = req.params;
        const { index, nouveauIndex, factureId } = req.body;
        const consommation = await consommationRepository
            .createQueryBuilder("consommation")
            .leftJoinAndSelect("consommation.facture", "facture")
            .leftJoin("facture.compteur", "compteur")
            .where("consommation.id = :id", { id: Number(id) })
            .andWhere("compteur.userId = :userId", { userId: req.user.id })
            .getOne();
        if (!consommation) {
            return res.status(404).json({ message: "Aucune consommation trouvée" });
        }
        consommation.index = index ?? consommation.index;
        consommation.nouveauIndex = nouveauIndex ?? consommation.nouveauIndex;
        if (factureId) {
            const facture = await factureRepository.findOneBy({ id: Number(factureId) });
            if (facture)
                consommation.facture = facture;
        }
        await consommationRepository.save(consommation);
        return res.json(consommation);
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erreur Serveur " });
    }
};
exports.updateConsommation = updateConsommation;
const getConsoId = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const consommation = await consommationRepository
            .createQueryBuilder("consommation")
            .leftJoinAndSelect("consommation.facture", "facture")
            .leftJoin("facture.compteur", "compteur")
            .where("consommation.id = :id", { id })
            .andWhere("compteur.userId = :userId", { userId: req.user.id })
            .getOne();
        if (!consommation) {
            return res.status(404).json({ message: "Consommation non trouvé" });
        }
        res.json(consommation);
    }
    catch (error) {
        console.error("Erreur serveur", error);
        res.status(500).json({ message: "Erreur serveur " });
    }
};
exports.getConsoId = getConsoId;
const deleteConso = async (req, res) => {
    try {
        const id = Number(req.params.id);
        // Vérifie que la consommation appartient à un compteur de l'utilisateur
        const consommation = await consommationRepository
            .createQueryBuilder("consommation")
            .leftJoin("consommation.facture", "facture")
            .leftJoin("facture.compteur", "compteur")
            .where("consommation.id = :id", { id })
            .andWhere("compteur.userId = :userId", { userId: req.user.id })
            .getOne();
        if (!consommation) {
            return res.status(404).json({ message: "Consommation non trouvée ou accès refusé" });
        }
        await consommationRepository.softDelete(consommation.id);
        res.json({ message: "Consommation supprimée avec succès" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erreur Serveur", error: error.message });
    }
};
exports.deleteConso = deleteConso;
//# sourceMappingURL=consommation.controller.js.map
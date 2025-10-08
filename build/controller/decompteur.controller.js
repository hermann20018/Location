"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDecompteur = exports.getDecompteurById = exports.updateDecompteur = exports.AddDecompteur = exports.getAllDecompteurs = void 0;
const data_source_1 = require("../data-source");
const Decompteur_1 = require("../entity/Decompteur");
const typeorm_1 = require("typeorm");
const decompteurRepository = data_source_1.AppDataSource.getRepository(Decompteur_1.Decompteur);
const getAllDecompteurs = async (req, res) => {
    const decompteurs = await decompteurRepository.find({
        where: { deletedAt: (0, typeorm_1.IsNull)() },
        relations: ["compteur", "locataire"]
    });
    res.json(decompteurs);
};
exports.getAllDecompteurs = getAllDecompteurs;
const AddDecompteur = async (req, res) => {
    const { numDecompteur, compteurId, locataireId } = req.body;
    const decompteur = decompteurRepository.create({ numDecompteur, compteur: { id: compteurId }, locataire: { id: locataireId } });
    await decompteurRepository.save(decompteur);
    res.status(201).json(decompteur);
};
exports.AddDecompteur = AddDecompteur;
const updateDecompteur = async (req, res) => {
    try {
        const { id } = req.params;
        const { numDecompteur, compteurId, locataireId } = req.body;
        const decompteur = await decompteurRepository.findOneBy({ id: Number(id) });
        if (!decompteur) {
            return res.status(404).json({ message: "Décompteur non trouvé" });
        }
        decompteur.numDecompteur = numDecompteur ?? decompteur.numDecompteur;
        if (compteurId) {
            decompteur.compteur = { id: compteurId };
        }
        if (locataireId) {
            decompteur.locataire = { id: locataireId };
        }
        await decompteurRepository.save(decompteur);
        return res.json(decompteur);
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erreur Serveur" });
    }
};
exports.updateDecompteur = updateDecompteur;
const getDecompteurById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const decompteur = await decompteurRepository.findOne({
            where: { id },
            relations: ["compteur", "locataire"]
        });
        if (!decompteur) {
            return res.status(404).json({ message: "Décompteur non trouvé" });
        }
        res.json(decompteur);
    }
    catch (error) {
        console.error("Erreur serveur:", error);
        res.status(500).json({ message: "Erreur Serveur" });
    }
};
exports.getDecompteurById = getDecompteurById;
const deleteDecompteur = async (req, res) => {
    const { id } = req.params;
    const decompteur = await decompteurRepository.softDelete({ id: parseInt(id) });
    if (decompteur.affected === 0) {
        return res.status(404).json({ message: "Décompteur non trouvé" });
    }
    res.json({ message: "Décompteur supprimé avec succès" });
};
exports.deleteDecompteur = deleteDecompteur;
//# sourceMappingURL=decompteur.controller.js.map
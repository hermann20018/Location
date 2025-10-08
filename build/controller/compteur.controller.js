"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCompteur = exports.getCompteurId = exports.updateCompteur = exports.AddCompteur = exports.getAllCompteurs = void 0;
const data_source_1 = require("../data-source");
const CompteurPrincipal_1 = require("../entity/CompteurPrincipal");
const User_1 = require("../entity/User");
const compteurRepository = data_source_1.AppDataSource.getRepository(CompteurPrincipal_1.CompteurPrincipal);
const userRepository = data_source_1.AppDataSource.getRepository(User_1.User);
const getAllCompteurs = async (req, res) => {
    try {
        // if(!req.user) return res.status(401).json({message: "Non autorisé"});
        const compteurs = await compteurRepository.find({
            where: { user: { id: req.user.id } },
            relations: { factures: true
            }
        });
        res.json(compteurs);
    }
    catch (err) {
        res.status(500).json({ message: "Erreur serveur", error: err.message });
    }
};
exports.getAllCompteurs = getAllCompteurs;
const AddCompteur = async (req, res) => {
    try {
        const { numCompteur } = req.body;
        const compteur = compteurRepository.create({ numCompteur, user: { id: req.user.id } });
        await compteurRepository.save(compteur);
        res.status(201).json(compteur);
    }
    catch (err) {
        res.status(500).json({ message: "Erreur serveur", error: err.message });
    }
};
exports.AddCompteur = AddCompteur;
const updateCompteur = async (req, res) => {
    try {
        const { id } = req.params;
        const { numCompteur } = req.body;
        const compteur = await compteurRepository.findOne({
            where: { id: Number(id), user: { id: req.user.id } }
        });
        if (!compteur) {
            return res.status(404).json({ message: "Aucun Compteur trouvé" });
        }
        compteur.numCompteur = numCompteur ?? compteur.numCompteur;
        await compteurRepository.save(compteur);
        return res.json(compteur);
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erreur Serveur " });
    }
};
exports.updateCompteur = updateCompteur;
const getCompteurId = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const compteur = await compteurRepository.findOne({
            where: { id, user: { id: req.user.id } },
        });
        if (!compteur) {
            return res.status(404).json({ message: "Compteur non trouvé" });
        }
        res.json(compteur);
    }
    catch (error) {
        console.error("Erreur serveur", error);
        res.status(500).json({ message: "Erreur serveur " });
    }
};
exports.getCompteurId = getCompteurId;
const deleteCompteur = async (req, res) => {
    const { id } = req.params;
    // On vérifie que le compteur appartient à l'utilisateur connecté
    const compteur = await compteurRepository.findOne({
        where: { id: parseInt(id), user: { id: req.user.id } },
    });
    if (!compteur) {
        return res.status(404).json({ message: "Compteur non trouvé pour cet utilisateur" });
    }
    await compteurRepository.softDelete({ id: compteur.id });
    res.json({ message: "Compteur supprimé avec succès" });
};
exports.deleteCompteur = deleteCompteur;
//# sourceMappingURL=compteur.controller.js.map
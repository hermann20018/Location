"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRepartitionFactureForPDF = exports.deleteFacture = exports.getRepartitionFacture = exports.getDecompteursByFacture = exports.getFactureById = exports.updateFacture = exports.AddFactures = exports.getAllFactures = void 0;
const data_source_1 = require("../data-source");
const Facture_1 = require("../entity/Facture");
const CompteurPrincipal_1 = require("../entity/CompteurPrincipal");
const PartLocataire_1 = require("../entity/PartLocataire");
const Consommation_1 = require("../entity/Consommation");
const Locataire_1 = require("../entity/Locataire");
const Decompteur_1 = require("../entity/Decompteur");
const factureRepository = data_source_1.AppDataSource.getRepository(Facture_1.Facture);
const compteurRepository = data_source_1.AppDataSource.getRepository(CompteurPrincipal_1.CompteurPrincipal);
const locataireRepository = data_source_1.AppDataSource.getRepository(Locataire_1.Locataire);
const decompteurRepository = data_source_1.AppDataSource.getRepository(Decompteur_1.Decompteur);
const consommationRepository = data_source_1.AppDataSource.getRepository(Consommation_1.Consommation);
const getAllFactures = async (req, res) => {
    try {
        const factures = await factureRepository.find({
            where: {
                compteur: { user: { id: req.user.id } }
            },
            relations: ["compteur", "consommations"],
        });
        const factureConsommation = factures.map(f => ({
            ...f,
            factureConsommation: f.consommations && f.consommations.length > 0,
        }));
        res.json(factureConsommation);
    }
    catch (err) {
        console.error("Error de récupération factures:", err);
        res.status(500).json({ message: "Erreur récupération factures" });
    }
};
exports.getAllFactures = getAllFactures;
const AddFactures = async (req, res) => {
    try {
        const { dateFacture, dateFin, mois, montantFacture, fraisTransaction, compteurId } = req.body;
        const compteur = await compteurRepository.findOne({
            where: { id: Number(compteurId), user: { id: req.user.id } },
        });
        if (!compteur) {
            return res.status(403).json({ message: "Vous ne pouvez pas créer une facture pour ce compteur" });
        }
        // Sécuriser la conversion en Date
        if (!dateFacture) {
            return res.status(400).json({ message: "La date de facture est obligatoire" });
        }
        const date = new Date(dateFacture);
        if (isNaN(date.getTime())) {
            return res.status(400).json({ message: "Date de facture invalide." });
        }
        if (!dateFin) {
            return res.status(400).json({ message: "La date de fin est obligatoire" });
        }
        const fin = new Date(dateFin);
        if (isNaN(fin.getTime())) {
            return res.status(400).json({ message: "Date fin invalide" });
        }
        if (fin < date) {
            return res.status(400).json({ message: "La date de fin doit etre supérieure a la date facture" });
        }
        const overlapping = await factureRepository.createQueryBuilder("facture")
            .where("facture.compteurId= :compteurId", { compteurId })
            .andWhere("(facture.dateFacture <= :fin AND facture.dateFin >= :date)", { date, fin })
            .getOne();
        if (overlapping) {
            return res.status(400).json({
                message: "Une facture existe déja pour cette période"
            });
        }
        // if (mois && !/^\d{4}-\d{2}$/.test(mois)) {
        //   return res.status(400).json({ message: "Format du mois invalide (attendu: YYYY-MM)." });
        // }
        const month = new Date(mois);
        if (isNaN(month.getTime())) {
            return res.status(400).json({ message: "Mois invalie" });
        }
        const facture = new Facture_1.Facture();
        facture.dateFacture = date;
        facture.dateFin = fin;
        facture.mois = mois;
        facture.montantFacture = montantFacture;
        facture.fraisTransaction = fraisTransaction;
        facture.compteur = compteur;
        await factureRepository.save(facture);
        res.status(201).json(facture);
    }
    catch (err) {
        console.error("Erreur lors de l'ajout d'une facture :", err);
        res.status(500).json({ message: "Erreur interne serveur" });
    }
};
exports.AddFactures = AddFactures;
const updateFacture = async (req, res) => {
    try {
        const { id } = req.params;
        const { dateFacture, dateFin, mois, montantFacture, compteurId } = req.body;
        const facture = await factureRepository.findOne({
            where: { id: Number(id) },
            relations: ["compteur", "compteur.user"]
        });
        if (!facture || facture.compteur.user.id !== req.user.id) {
            return res.status(404).json({ message: "Facture non trouvé" });
        }
        facture.dateFacture = dateFacture ?? facture.dateFacture;
        facture.dateFin = dateFin ?? facture.dateFin;
        facture.mois = mois ?? facture.mois;
        facture.montantFacture = montantFacture ?? facture.montantFacture;
        if (compteurId) {
            const compteur = await compteurRepository.findOne({
                where: { id: Number(compteurId), user: { id: req.user.id } }
            });
            if (!compteur) {
                return res.status(404).json({ message: "Compteur non trouvé" });
            }
            facture.compteur = compteur;
        }
        await factureRepository.save(facture);
        return res.json(facture);
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erreur Serveur" });
    }
};
exports.updateFacture = updateFacture;
const getFactureById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const facture = await factureRepository.findOne({
            where: { id, compteur: { user: { id: req.user.id } } },
            relations: ["compteur", "compteur.user"]
        });
        if (!facture) {
            return res.status(404).json({ message: "Facure non trouvé" });
        }
        res.json(facture);
    }
    catch (error) {
        console.error("Erreur serveur:", error);
        res.status(500).json({ message: "Erreur Serveur" });
    }
};
exports.getFactureById = getFactureById;
const getDecompteursByFacture = async (req, res) => {
    const { id } = req.params;
    try {
        const facture = await factureRepository.findOne({
            where: { id: Number(id), compteur: { user: { id: req.user.id } } },
            relations: ["compteur", "compteur.decompteurs", "compteur.decompteurs.locataire"]
        });
        if (!facture)
            return res.status(404).json({ message: "Facture introuvable" });
        const decompteursMap = {};
        for (const d of facture.compteur.decompteurs) {
            // chercher la dernière consommation pour ce décompteur
            const dernierConsommation = await consommationRepository.findOne({
                where: { decompteur: { id: d.id } },
                order: { id: "DESC" }
            });
            decompteursMap[d.id] = {
                id: d.id,
                numDecompteur: d.numDecompteur,
                locataire: d.locataire,
                dernierIndex: dernierConsommation ? dernierConsommation.nouveauIndex : null
            };
        }
        res.json(Object.values(decompteursMap));
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur récupération décompteurs" });
    }
};
exports.getDecompteursByFacture = getDecompteursByFacture;
const getRepartitionFacture = async (req, res) => {
    try {
        const { id } = req.params;
        // Récupérer la facture avec les relations nécessaires, incluant les locataires supprimés
        const facture = await factureRepository
            .createQueryBuilder("facture")
            .leftJoinAndSelect("facture.compteur", "compteur")
            .leftJoinAndSelect("compteur.decompteurs", "decompteur")
            .leftJoinAndSelect("decompteur.locataire", "locataire")
            .leftJoinAndSelect("decompteur.consommations", "consommation")
            .leftJoinAndSelect("decompteur.compteur", "decompteurCompteur")
            .leftJoinAndSelect("consommation.facture", "consFacture")
            .leftJoinAndSelect("facture.partlocataires", "partlocataire")
            .leftJoinAndSelect("partlocataire.locataire", "partLocataireLoc")
            .withDeleted()
            .where("facture.id = :id AND compteur.userId= :userId", { id: Number(id), userId: req.user.id })
            .getOne();
        console.log("Facture récupérée:", JSON.stringify(facture, null, 2));
        if (!facture) {
            console.log("Erreur: Facture non trouvée pour id:", id);
            return res.status(404).json({ message: "Facture non trouvée" });
        }
        // Calculer la consommation par décompteur
        const decompteurs = facture.compteur.decompteurs;
        const consoDecompt = decompteurs
            .map(d => {
            const consommation = d.consommations
                .filter(c => c.facture?.id === facture.id)
                .reduce((sum, c) => sum + (c.nouveauIndex - c.index), 0);
            console.log(`Consommation pour décompteur ${d.id} (locataire ${d.locataire?.id ?? 'N/A'}${d.locataire?.deletedAt ? ' [Locataire Supprimé]' : ''}):`, consommation);
            return { decompteur: d, consommation, locataire: d.locataire };
        })
            .filter(d => d.consommation > 0); // Ignorer les décompteurs sans consommation
        // Calculer la consommation totale
        const totalConsommation = consoDecompt.reduce((sum, d) => sum + d.consommation, 0);
        console.log("Consommation totale:", totalConsommation);
        if (totalConsommation === 0) {
            console.log("Erreur: Consommation totale = 0");
            return res.status(400).json({ message: "Consommation totale = 0, impossible de répartir" });
        }
        // Calculer le prix unitaire
        const montantFacture = facture.montantFacture;
        // const fraisTransaction= facture.fraisTransaction;
        const frais = facture.fraisTransaction != null ? Number(facture.fraisTransaction) : 0.02;
        const montantFrais = montantFacture * frais;
        const montantTotal = montantFacture + montantFrais;
        const prixUnitaire = montantTotal / totalConsommation;
        console.log("Montant frais:", montantFrais, "Montant total:", montantTotal, "Prix unitaire:", prixUnitaire);
        // Mettre à jour ou insérer les parts locataires par locataire
        const partRepository = data_source_1.AppDataSource.getRepository(PartLocataire_1.PartLocataire);
        await data_source_1.AppDataSource.transaction(async (transactionalEntityManager) => {
            const consoParLocataire = {};
            consoDecompt.forEach(d => {
                if (!d.locataire)
                    return;
                const locataireId = d.locataire.id.toString();
                if (!consoParLocataire[locataireId]) {
                    consoParLocataire[locataireId] = { consommation: 0, decompteurs: [] };
                }
                consoParLocataire[locataireId].consommation += d.consommation;
                consoParLocataire[locataireId].decompteurs.push(d.decompteur);
            });
            for (const [locataireId, data] of Object.entries(consoParLocataire)) {
                const montantapayer = Number((data.consommation * prixUnitaire).toFixed(2));
                console.log(`Montant à payer pour locataire ${locataireId}:`, montantapayer);
                const existingPart = await transactionalEntityManager.findOne(PartLocataire_1.PartLocataire, {
                    where: {
                        facture: { id: facture.id },
                        locataire: { id: Number(locataireId) },
                    },
                    withDeleted: true,
                });
                if (existingPart) {
                    await transactionalEntityManager.update(PartLocataire_1.PartLocataire, { id: existingPart.id }, { montantapayer });
                    console.log(`Mise à jour montantapayer pour locataire ${locataireId}:`, montantapayer);
                }
                else {
                    const result = await transactionalEntityManager.insert(PartLocataire_1.PartLocataire, {
                        facture: { id: facture.id },
                        locataire: { id: Number(locataireId) },
                        montantapayer,
                    });
                    console.log(`Insertion pour locataire ${locataireId}:`, result);
                }
            }
        });
        // Récupérer les parts locataires mises à jour
        const updatedParts = await partRepository
            .createQueryBuilder("partlocataire")
            .leftJoinAndSelect("partlocataire.locataire", "locataire")
            .withDeleted()
            .where("partlocataire.factureId = :id", { id: facture.id })
            .getMany();
        console.log("Parts locataires après mise à jour:", JSON.stringify(updatedParts, null, 2));
        // Préparer la réponse avec une entrée par décompteur
        const repartition = consoDecompt.map(d => {
            const montantapayer = Number((d.consommation * prixUnitaire).toFixed(2));
            console.log(`Répartition pour décompteur ${d.decompteur.id} (locataire ${d.locataire?.id ?? 'N/A'}${d.locataire?.deletedAt ? ' [Supprimé]' : ''}):`, {
                decompteurId: d.decompteur.id,
                locataireId: d.locataire?.id ?? 'N/A',
                consommation: d.consommation,
                montantapayer,
                numDecompteur: d.decompteur.numDecompteur
            });
            return {
                decompteurId: d.decompteur.id,
                locataireId: d.locataire?.id ?? null,
                nom: d.locataire
                    ? `${d.locataire.nom} ${d.locataire.prenom}${d.locataire.deletedAt ? " (Locataire supprimé)" : ""}`
                    : "Locataire supprimé",
                consommation: d.consommation,
                montantapayer,
                numDecompteur: d.decompteur.numDecompteur
            };
        });
        console.log("Réponse finale:", {
            factureId: facture.id,
            compteurId: facture.compteur.id,
            montantFacture,
            prixUnitaire,
            totalConsommation,
            frais,
            montantFrais,
            montantTotal,
            repartition,
        });
        return res.json({
            factureId: facture.id,
            compteurId: facture.compteur.id,
            dateFacture: facture.dateFacture,
            dateFin: facture.dateFin,
            mois: facture.mois,
            montantFacture,
            prixUnitaire,
            totalConsommation,
            montantFrais,
            montantTotal,
            repartition,
        });
    }
    catch (err) {
        console.error("Erreur dans getRepartitionFacture:", err);
        return res.status(500).json({ message: "Erreur serveur", error: err?.message || err });
    }
};
exports.getRepartitionFacture = getRepartitionFacture;
const deleteFacture = async (req, res) => {
    const { id } = req.params;
    const facture = await factureRepository.findOne({
        where: { id: parseInt(id), compteur: { user: { id: req.user.id } } }
    });
    if (!facture)
        return res.status(404).json({ message: "Facture non trouvée pour cet utilisateur" });
    await factureRepository.softDelete({ id: facture.id });
    res.json({ message: "Facture supprimé avec succès" });
};
exports.deleteFacture = deleteFacture;
// function formatMoisAnneeUTC(date: Date) {
//   const d = new Date(date);
//   const mois = d.getUTCMonth(); // 0 = janvier
//   const annee = d.getUTCFullYear();
//   const moisFR = [
//     "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
//     "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
//   ];
//   return `${moisFR[mois]} ${annee}`;
// }
const getRepartitionFactureForPDF = async (factureId, userId) => {
    const qb = factureRepository
        .createQueryBuilder("facture")
        .leftJoinAndSelect("facture.compteur", "compteur")
        .leftJoinAndSelect("compteur.decompteurs", "decompteur")
        .leftJoinAndSelect("decompteur.locataire", "locataire")
        .leftJoinAndSelect("decompteur.consommations", "consommation")
        .leftJoinAndSelect("decompteur.compteur", "decompteurCompteur") // ✅ ajouté
        .leftJoinAndSelect("consommation.facture", "consFacture") // ✅ ajouté
        .leftJoinAndSelect("facture.partlocataires", "partlocataire")
        .leftJoinAndSelect("partlocataire.locataire", "partLocataireLoc") // ✅ ajouté
        .withDeleted()
        .where("facture.id = :id", { id: Number(factureId) });
    if (userId) {
        qb.andWhere("compteur.userId = :userId", { userId });
    }
    const facture = await qb.getOne();
    if (!facture)
        return null;
    const decompteurs = facture.compteur?.decompteurs || [];
    // 🔹 Calcul consommation par décompteur
    const consoDecompt = decompteurs.map(d => {
        const conso = d.consommations?.reduce((sum, c) => {
            if (!c.facture || c.facture.id !== facture.id)
                return sum;
            return sum + (c.nouveauIndex - c.index);
        }, 0) || 0;
        return { decompteur: d, consommation: conso, locataire: d.locataire };
    }).filter(d => d.consommation > 0);
    const totalConsommation = consoDecompt.reduce((sum, d) => sum + d.consommation, 0);
    const montantFacture = facture.montantFacture || 0;
    const prixUnitaire = totalConsommation > 0 ? montantFacture / totalConsommation : 0;
    const frais = facture.fraisTransaction != null ? Number(facture.fraisTransaction) : 0.02;
    const montantFrais = montantFacture * frais;
    const dateFacture = facture.dateFacture ? new Date(facture.dateFacture).toLocaleDateString("fr-FR", { month: "long", year: "numeric" }) : "N/A";
    const dateFin = facture.dateFin ? new Date(facture.dateFin).toLocaleDateString("fr-FR", { month: "long", year: "numeric" }) : "N/A";
    // 🔹 Répartition finale
    const repartition = consoDecompt.map(d => ({
        decompteurId: d.decompteur.id,
        locataireId: d.locataire?.id ?? null,
        nom: d.locataire
            ? `${d.locataire.nom ?? ""} ${d.locataire.prenom ?? ""}${d.locataire.deletedAt ? " (Supprimé)" : ""}`
            : "Locataire supprimé",
        consommation: d.consommation,
        montantapayer: Number((d.consommation * prixUnitaire).toFixed(2)),
        numDecompteur: d.decompteur.numDecompteur ?? "N/A"
    }));
    return {
        montantFacture,
        totalConsommation,
        dateFacture,
        dateFin,
        prixUnitaire,
        fraisTransaction: frais,
        montantFrais,
        repartition
    };
};
exports.getRepartitionFactureForPDF = getRepartitionFactureForPDF;
//# sourceMappingURL=facture.controller.js.map